import { FC, memo, useEffect } from "react";
import styles from "./BuilderSearchPage.module.css";
import { useAppDispatch, useAppSelector } from "src/hooks/redux.hook";
import companySearchAction from "src/store/actions/Company/CompanySearchAction";
import BuilderItem from "src/components/Client/BuilderSearchPage/BuilderItem";
import { useNavigate } from "react-router-dom";

const BuilderSearchPage: FC<any> = () => {
  const companySelector = useAppSelector((s) => s.companySearchReducer);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(companySearchAction.getAllCompanies(0));
  }, []);

  const onMoreClick = () => {
    dispatch(
      companySearchAction.getAllCompanies(
        companySelector.companies.length,
        10,
        true
      )
    );
  };

  const toCompany = (uuid: string) => {
    window.scrollTo(0, 0);
    navigate(`/builder/info/${uuid}`);
  };

  return (
    <>
      <div className={styles.container}>
        {companySelector.companies.map((item) => {
          return (
            <BuilderItem
              data={item}
              toNavigate={() => {
                toCompany(item.uuid);
              }}
            />
          );
        })}

        <span className={styles.btnMore} onClick={onMoreClick}>
          Показать ещё
        </span>
      </div>
    </>
  );
};

export default memo(BuilderSearchPage);
