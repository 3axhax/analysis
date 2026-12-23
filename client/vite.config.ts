import { JSDOM } from "jsdom";
import { defineConfig, loadEnv } from "vite";
import {
  getArticleRoute,
  isArticleCatalogPath,
} from "./src/shared/catalog/article-routes.mjs";
import type { ArticleCatalog } from "./src/shared/catalog/article-catalog";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import {
  renderPageHead,
  publicPaths,
} from "./src/shared/lib/seo/page-metadata.mjs";
import type { ViteDevServer } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [
      react(),
      tailwindcss(),
      (() => {
        let server: ViteDevServer;
        return {
          name: "page-metadata-dev",
          apply: "serve" as const,
          configureServer(devServer: ViteDevServer) {
            server = devServer;
          },
          async transformIndexHtml(
            html: string,
            context: { originalUrl?: string; path: string },
          ) {
            const pathname = new URL(
              context.originalUrl ?? context.path,
              "http://localhost",
            ).pathname;
            const path = pathname.replace(/\/+$/, "") || "/";
            let catalog: ArticleCatalog | undefined;
            if (isArticleCatalogPath(path)) {
              // Only the public catalog is used for HTML; never fetch saved results.
              const catalogUrl =
                env.ARTICLE_CATALOG_URL ||
                `${env.VITE_BASE_API_URL}/analysisType?view=articles`;
              const response = await fetch(catalogUrl, {
                signal: AbortSignal.timeout(5000),
                redirect: "error",
              });
              if (!response.ok)
                throw new Error(
                  "Public article catalog unavailable for prerender",
                );
              catalog = (await response.json()) as ArticleCatalog;
            }
            const article = getArticleRoute(path, catalog);
            let body = "";
            if (publicPaths.includes(path) || article) {
              const { renderPublicPage } = await server.ssrLoadModule(
                "/src/entry-server.tsx",
              );
              body = renderPublicPage(path, catalog);
            }
            let result = renderPageHead(
              html, pathname, article?.title, article?.description,
              article ? JSDOM.fragment(body) : undefined,
            );
            if (body) {
              result = result.replace(
                '<div id="root"></div>',
                () => `<div id="root" data-prerendered="true">${body}</div>`,
              );
            }
            if (catalog) {
              const serialized = JSON.stringify(catalog).replace(
                /</g,
                "\\u003c",
              );
              result = result.replace(
                "</body>",
                `<script id="article-catalog-data" type="application/json">${serialized}</script></body>`,
              );
            }
            return result;
          },
        };
      })(),
    ],
    resolve: {
      alias: {
        "@": "/src",
        "@app": "/src/app",
        "@pages": "/src/pages",
        "@widgets": "/src/widgets",
        "@features": "/src/features",
        "@entities": "/src/entities",
        "@shared": "/src/shared",
        "@locales": "/src/locales",
      },
    },
    server: {
      host: true,
      port: 5173,
      watch: {
        usePolling: true,
        interval: 1000,
      },
    },
  };
});
