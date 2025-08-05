import { FC, memo } from "react";
import styles from "./BuilderSection.module.css";
import defImg from "src/resources/images/default_img_rect.png";
import { Link } from "react-router-dom";
import { ICompanyData } from "src/models/Project/IProjectResponseModel";

export interface IBuilderSectionProps {
  data: ICompanyData;
  onBuilderNavigate: () => void;
}

/**
 * Компонент секции для отображения информации о застройщике
 * @returns {FC<IBuilderSectionProps>} Функциональный компонент
 */
const BuilderSection: FC<IBuilderSectionProps> = ({ data, onBuilderNavigate }) => {

  return (
    <>
        <div className={styles.container}>
            <img src={data.logo} className={styles.logo}/>
            <div className={styles.content}>
                <span>Застройщик</span>
                <span className={styles.link} onClick={onBuilderNavigate}><b>{data.title}</b></span>
            </div>
        </div>
    </>
  );
};

export default memo(BuilderSection);
