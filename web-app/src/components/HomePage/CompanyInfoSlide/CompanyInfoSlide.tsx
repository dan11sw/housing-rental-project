import { memo } from "react";
import styles from "./CompanyInfoSlide.module.scss";

const CompanyInfoSlide = () => {
  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <div className={styles.title}>18 компаний</div>
        <div className={styles.text}>
          Каталог застройщиков включает строительные организаций, которые
          возводят новостройки в Сочи.
        </div>
      </div>

      <div className={styles.item}>
        <div className={styles.title}>165 квартир</div>
        <div className={styles.text}>
          Каталог застройщиков включает строительные организаций, которые
          возводят новостройки в Сочи. Каталог застройщиков включает
          строительные организаций, которые возводят новостройки в Сочи.
        </div>
      </div>

      <div className={styles.item}>
        <div className={styles.title}>58 частных домов</div>
        <div className={styles.text}>
          Каталог застройщиков включает строительные организаций, которые
          возводят новостройки в Сочи.
        </div>
      </div>
    </div>
  );
};
export default memo(CompanyInfoSlide);
