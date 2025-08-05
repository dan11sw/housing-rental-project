/* Библиотеки */
import React, { FC } from "react";

/* Компоненты */
import BuilderItem, {
  IBuilderItem,
} from "src/components/Builder/BuilderItem/BuilderItem";

/* Стили */
import styles from "./BuilderListPage.module.scss";

const mockData = [
  {
    name: "Company",
    year_found: 1999,
    passed_object: 1999,
    build_object: 1000,
  } as IBuilderItem,
];

const BuilderListPage: FC<any> = () => {
  return (
    <>
      <div className={styles.mainContainer}>
        <div className={styles.header}>
          <p>Застройщики</p>
        </div>
        <div>
          {mockData.map((item) => {
            return <BuilderItem {...item} />;
          })}
        </div>
      </div>
    </>
  );
};

export default React.memo(BuilderListPage);
