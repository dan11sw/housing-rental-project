import { useNavigate } from "react-router-dom";
import css from "./Footer.module.scss";
import Space from "src/components/Space";

const Footer = () => {
  const navigate = useNavigate();

  const toMain = () => {
    window.scrollTo(0, 0);
    navigate("/home");
  };

  const toSearch = () => {
    window.scrollTo(0, 0);
    navigate("/project-search");
  }

  const toBuilder = () => {
    window.scrollTo(0, 0);
    navigate("/builder-search");
  }

  const toPlug = () => {
    window.scrollTo(0, 0);
    navigate("/plug");
  }

  return (
    <footer className={css.page}>
      <div className={css.line} />

      <Space h={40} />

      <div className={css.footerContainer}>
        <div className={css.cYearBox}>
          <div className={css.year}>© 2023</div>
        </div>

        <div className={css.navAndContactBox}>
          <div className={css.title}>НАВИГАЦИЯ</div>
          <Space h={32} />
          <div className={css.navMenuItem} onClick={toMain}>Главная</div>
          <Space h={16} />
          <div className={css.navMenuItem} onClick={toSearch}>Поиск</div>
          <Space h={16} />
          <div className={css.navMenuItem} onClick={toBuilder}>Застройщики</div>
        </div>

        <div className={css.navAndContactBox}>
          <div className={css.title}>КОНТАКТЫ</div>
          <Space h={32} />
          <div className={css.contactMenuItem}>+7 952 952 95 52</div>
          <Space h={16} />
          <div className={css.contactMenuItem}>swdaniel@yandex.ru</div>
        </div>

        <div className={css.confidentialityBox}>
          <div className={css.text} onClick={toPlug}>Политика конфиденциальности</div>
          <div className={css.text} onClick={toPlug}>Карта сайта</div>
        </div>
      </div>

      <Space h={96} />
    </footer>
  );
};

export default Footer;
