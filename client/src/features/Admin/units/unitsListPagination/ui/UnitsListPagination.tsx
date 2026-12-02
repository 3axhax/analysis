import { Pagination } from "@shared/ui";
import { useAppDispatch, useAppSelector } from "@shared/store/hooks.ts";
import { getUnitsListWithTranslate } from "@entities/units";
import { selectUnitsCurrentPage, selectUnitsTotalPage, setCurrentPage } from "@entities/units/model/slice";

export const UnitsListPagination = () => {
  const dispatch = useAppDispatch();

  const currentPage = useAppSelector(selectUnitsCurrentPage);
  const totalPages = useAppSelector(selectUnitsTotalPage);

  const handlerPageSelect = (page: number) => {
    dispatch(setCurrentPage(page));
    dispatch(getUnitsListWithTranslate());
  };

  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageSelect={handlerPageSelect}
    />
  );
};
