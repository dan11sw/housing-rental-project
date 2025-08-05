import { FC, memo } from "react";
import styles from "./BuilderItem.module.scss";
import { ICompanyModel } from "src/models/Company/ICompanySearchResponse";
import { getPublicAddress } from "src/utils/file";
import classNames from "classnames";
import { declOfNum } from "src/utils/date";

export interface IBuilderItemProps {
  data: ICompanyModel;
  toNavigate: () => void;
}

const BuilderItem: FC<IBuilderItemProps> = ({ data, toNavigate }) => {
  return (
    <>
      <div className={styles.container} onClick={toNavigate}>
        <div className={styles.item}>
          <img
            className={styles.img}
            src={getPublicAddress(data.data.logo)}
            loading="lazy"
          />
        </div>
        <div className={classNames(styles.item, styles.itemTitle)}>
          <span>{data.data.title}</span>
        </div>
        <div className={classNames(styles.item, styles.itemDescription)}>
          <span className={styles.description}>
            {data.data.description.slice(0, 200)}
            {data.data.description.length > 200 ? "..." : ""}
          </span>
        </div>
        <div className={classNames(styles.item, styles.itemObjects)}>
          <span>
            {data.count_objects}{" "}
            {declOfNum(data.count_objects as number, [
              "объект",
              "объекта",
              "объектов",
            ])}
          </span>
          <span>в работе</span>
        </div>
      </div>
    </>
  );
};

export default memo(BuilderItem);
