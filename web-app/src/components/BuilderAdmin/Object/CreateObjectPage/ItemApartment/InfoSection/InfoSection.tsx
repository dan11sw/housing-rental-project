import { FC, memo } from "react";
import styles from "./InfoSection.module.css";
import { IData } from "src/models/Project/IProjectResponseModel";
import { IApartmentModel } from "src/models/Object/IObjectModel";

export interface IInfoSectionProps {
  data: IApartmentModel;
}

/**
 * Функциональный компонент информации
 * @returns {FC<IInfoSectionProps>} Функциональный компонент
 */
const InfoSection: FC<IInfoSectionProps> = ({ data }) => {
  return (
    <>
      <div className={styles.container}>
        <div>
          <h1 className={styles.title}>{data?.title}</h1>
          <span>{data.address}</span>
        </div>
        <div>
          <h1>{data.price_all.toLocaleString('ru-RU')} ₽</h1>
          <span>
            {data?.price_km} ₽/м<sup>2</sup>
          </span>
        </div>
        <div>
          <span>{data.description.slice(0, 300)} {(data.description.length >= 300)? '...' : ''}</span>
        </div>
      </div>
    </>
  );
};

export default memo(InfoSection);
