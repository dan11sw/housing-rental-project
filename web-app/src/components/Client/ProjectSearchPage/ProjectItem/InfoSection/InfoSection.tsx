import { FC, memo } from "react";
import styles from "./InfoSection.module.scss";
import { IData } from "src/models/Project/IProjectResponseModel";

export interface IInfoSectionProps {
  data: IData | null;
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
          <h1>{data?.title}</h1>
        </div>
        <div>
          <h1>Описание проекта</h1>
          <span className={styles.description}>
            {data?.description.slice(0, 256)}
          </span>
        </div>
      </div>
    </>
  );
};

export default memo(InfoSection);
