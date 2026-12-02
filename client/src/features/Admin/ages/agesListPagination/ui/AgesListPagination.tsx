import { Pagination } from "@shared/ui";
import { useAppDispatch, useAppSelector } from "@shared/store/hooks.ts";
import { getAgesListWithTranslate } from "@entities/ages/model/extraReducers";
import { selectAgesCurrentPage, selectAgesTotalPage, setCurrentPage } from "@entities/ages/model/slice";

export const AgesListPagination = () => {
  const dispatch = useAppDispatch();

  const currentPage = useAppSelector(selectAgesCurrentPage);
  const totalPages = useAppSelector(selectAgesTotalPage);

  const handlerPageSelect = (page: number) => {
    dispatch(setCurrentPage(page));
    dispatch(getAgesListWithTranslate());
  };

  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageSelect={handlerPageSelect}
    />
  );
};
