import { FC, memo } from "react";
import styles from "./BuilderSection.module.css";
import defImg from "src/resources/images/default_img_rect.png";
import { Link, useNavigate } from "react-router-dom";
import { ICompanyData } from "src/models/Project/IProjectResponseModel";

export interface IBuilderSectionProps {
  data: ICompanyData | null;
  date_delivery: string;
  onProjectNavigate: () => void;
  onBuilderNavigate: () => void;
}

/**
 * Компонент секции для отображения информации о застройщике
 * @returns {FC<IBuilderSectionProps>} Функциональный компонент
 */
const BuilderSection: FC<IBuilderSectionProps> = ({
  data,
  date_delivery,
  onProjectNavigate,
  onBuilderNavigate,
}) => {
  return (
    <>
      <div className={styles.container}>
        <img src={data ? data.logo : ""} className={styles.logo} />
        <div className={styles.content}>
          <span>Застройщик</span>
          <span className={styles.link} onClick={onBuilderNavigate}>
            <b>{data ? data.title : ""}</b>
          </span>
        </div>
        <div className={styles.content}>
          <Link to={"/project-search"} className={styles.link}>
            ещё от застройщика
          </Link>
          <div className={styles.phone} onClick={onProjectNavigate}>
            <span>Подробнее</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(BuilderSection);
