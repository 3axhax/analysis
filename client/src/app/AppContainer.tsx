import { StatisticsConsent } from "@pages/consentPersonalData/ui/StatisticsConsent";
import { BackToTop } from "@pages/articles/BackToTop";
import { CatalogAgentTools } from "@shared/lib/agents/CatalogAgentTools";
import { lazy, startTransition, Suspense, useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@shared/store/hooks.ts";
import { PoliticsAgreementBlock } from "@features/politicsAgreementBlock";
import { Metrica } from "@features/metrica/Metrica";
import { InfoModal } from "@features/infoModal";
import { Navigation } from "@widgets/navigation";
import { NotFoundPage } from "@pages/404";
import { AboutPage } from "@pages/about";
import { ContactsPage } from "@pages/contacts";
import { AnalysisGroupPage } from "@pages/analysis/AnalysisGroupPage";
import { AnalysisPage } from "@pages/analysis";
import { ArticlesPage } from "@pages/articles/ArticlesPage";
import { GuideArticlePage } from "@pages/articles/GuideArticlePage";
import { AnalysisPointArticlePage } from "@pages/articles/AnalysisPointArticlePage";
import { checkLSUser, selectIsUserAdmin } from "@entities/user";
import { ConsentPersonalData } from "@pages/consentPersonalData";
import { PolicyPersonalData } from "@pages/policyPersonalData";
import { Basement } from "@pages/basement";
import { usePageCanonical } from "@shared/hooks/usePageCanonical.ts";
import { usePageMetadata } from "@shared/hooks/usePageMetadata.ts";
import { ClientOnly } from "@shared/ui/ClientOnly.tsx";
import { PublicNavigation } from "@widgets/navigation/ui/PublicNavigation.tsx";
import { ArticleCatalogContext, type ArticleCatalog } from "@shared/catalog/article-catalog";
import { getArticleRoute, isArticleCatalogPath } from "@shared/catalog/article-routes.mjs";

const AnalysisResultPage = lazy(() => import("@pages/analysisResult").then(module => ({ default: module.AnalysisResultPage })));
const TestPage = lazy(() => import("@pages/test").then(module => ({ default: module.TestPage })));
const LogoutPage = lazy(() => import("@pages/logout").then(module => ({ default: module.LogoutPage })));
const TranslationsPage = lazy(() => import("@pages/Admin/translations").then(module => ({ default: module.TranslationsPage })));
const UnitsPage = lazy(() => import("@pages/Admin/units").then(module => ({ default: module.UnitsPage })));
const AgesPage = lazy(() => import("@pages/Admin/ages").then(module => ({ default: module.AgesPage })));
const AnalysisPointsPage = lazy(() => import("@pages/Admin/analysisPoints").then(module => ({ default: module.AnalysisPointsPage })));
const DescriptionsPage = lazy(() => import("@pages/Admin/descriptions").then(module => ({ default: module.DescriptionsPage })));
const AnalysisTypePage = lazy(() => import("@pages/Admin/analysisType").then(module => ({ default: module.AnalysisTypePage })));

function AppContainer({ initialCatalog }: { initialCatalog?: ArticleCatalog }) {
  const dispatch = useAppDispatch();
  const isUserAdmin = useAppSelector(selectIsUserAdmin);
  const { pathname, search, hash } = useLocation();
  const [catalog, setCatalog] = useState(initialCatalog);
  const [failed, setFailed] = useState(false);
  const needsCatalog = pathname === "/" || isArticleCatalogPath(pathname);
  const article = getArticleRoute(pathname, catalog);
  const title = article?.title;
  const description = article?.description;
  usePageCanonical(pathname, title);
  usePageMetadata(pathname, title, description);

  useEffect(() => {
    if (!needsCatalog) return;

    const url = `${import.meta.env.VITE_BASE_API_URL}/analysisType?view=articles`;
    let request: AbortController | undefined;

    function refreshCatalog() {
      request?.abort();
      const controller = new AbortController();
      request = controller;
      fetch(url, { signal: controller.signal, cache: "no-store" })
        .then((response) => {
          if (!response.ok) throw new Error("Catalog unavailable");
          return response.json();
        })
        .then((data: ArticleCatalog) => {
          if (controller.signal.aborted) return;
          startTransition(() => {
            // Focus/navigation still refresh the catalog. Keep its identity when
            // the public projection is unchanged to avoid re-rendering every
            // article, accordion and form after initial hydration.
            setCatalog(current => JSON.stringify(current) === JSON.stringify(data) ? current : data);
            setFailed(false);
          });
        })
        .catch(() => {
          if (!controller.signal.aborted) setFailed(true);
        });
    }

    refreshCatalog();
    window.addEventListener("focus", refreshCatalog);
    return () => {
      window.removeEventListener("focus", refreshCatalog);
      request?.abort();
    };
  }, [needsCatalog, pathname]);

  useEffect(() => {
    dispatch(checkLSUser());
  }, [dispatch]);

  return (
    <div className="page overflow-clip min-h-screen flex flex-col">
      <ClientOnly fallback={<PublicNavigation />}>
        <Navigation />
      </ClientOnly>
      <ArticleCatalogContext.Provider value={{ catalog, failed }}>
        <CatalogAgentTools />
        <Suspense fallback={<p role="status">Загрузка страницы…</p>}>
        <Routes>
          <Route path="/" element={<AnalysisPage />} />
          <Route path="/analizy/:slug" element={<AnalysisGroupPage />} />
          <Route path="/pokazateli/:slug" element={<AnalysisPointArticlePage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/:slug" element={<GuideArticlePage />} />
          <Route path="/test" element={<TestPage />} />
          <Route
            path="/analysis"
            element={<Navigate to={{ pathname: "/", search, hash }} replace />}
          />
          <Route path="/result/:resultId" element={<AnalysisResultPage />} />
          <Route path="/logout" element={<LogoutPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route
            path="/consent-personal-data"
            element={<ConsentPersonalData />}
          />
          <Route path="/consent-statistics" element={<StatisticsConsent />} />
          <Route path="/privacy-policy" element={<PolicyPersonalData />} />
          {isUserAdmin && (
            <>
              <Route path="/admin/translations" element={<TranslationsPage />} />
              <Route path="/admin/units" element={<UnitsPage />} />
              <Route path="/admin/ages" element={<AgesPage />} />
              <Route path="/admin/descriptions" element={<DescriptionsPage />} />
              <Route
                path="/admin/analysisPoints"
                element={<AnalysisPointsPage />}
              />
              <Route path="/admin/analysisType" element={<AnalysisTypePage />} />
            </>
          )}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        </Suspense>
      </ArticleCatalogContext.Provider>
      {article && <BackToTop />}
      <Basement />
      <ClientOnly>
        <Metrica />
        <InfoModal />
      </ClientOnly>
      <PoliticsAgreementBlock />
    </div>
  );
}

export default AppContainer;
