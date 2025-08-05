import { FC, memo } from "react";
import styles from "./ObjectItemHome.module.css";
import { IObject } from "src/models/User/IFilterHome";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { getPublicAddress } from "src/utils/file";
import { declOfNum } from "src/utils/date";
import { useNavigate } from "react-router-dom";
import UserRoute from "src/constants/addresses/routes/user.route";
import { ButtonView } from "./styled";

export interface IObjectItemHomeProps {
  data: IObject;
  select: boolean;
  clickHandler: () => void;
}

const ObjectItemHome: FC<IObjectItemHomeProps> = ({ data, select, clickHandler }) => {
  const navigate = useNavigate();

  const toObject = (uuid) => {
    window.scrollTo(0, 0);
    navigate(`${UserRoute.ObjectInfo}/${uuid}`);
  };

  return (
    <>
      <div className={styles.container}>
        <Swiper
          style={{
            // @ts-ignore
            "--swiper-navigation-color": "#fff",
            "--swiper-pagination-color": "#fff",
          }}
          zoom={true}
          navigation={true}
          pagination={{
            clickable: true,
          }}
          modules={[Navigation, Pagination]}
          className="mySwiper"
        >
          {data.images.map((item) => {
            return (
              <SwiperSlide className={styles.slide}>
                <img
                  src={item.filepath}
                  loading="lazy"
                  className={styles.img}
                />
                <div className="swiper-zoom-container swiper-lazy-preloader swiper-lazy-preloader-white"></div>
              </SwiperSlide>
            );
          })}
        </Swiper>
        {!select && (
          <div className={styles.content} onClick={clickHandler}>
            <span className={styles.title}>{data.title}</span>
            <span>Средняя цена: {data.avg_price} ₽</span>
            <span>
              {data.count_apartments}{" "}
              {declOfNum(data.count_apartments as number, [
                "квартира",
                "квартиры",
                "квартир",
              ])}
            </span>
            <ButtonView onClick={() => toObject(data.uuid)}>
              Посмотреть
            </ButtonView>
          </div>
        )}
        {select && (
          <div className={styles.contentSelect} onClick={clickHandler}>
            <span className={styles.title}>{data.title}</span>
            <span>Средняя цена: {data.avg_price} ₽</span>
            <span>
              {data.count_apartments}{" "}
              {declOfNum(data.count_apartments as number, [
                "квартира",
                "квартиры",
                "квартир",
              ])}
            </span>
            <ButtonView onClick={() => toObject(data.uuid)}>
              Посмотреть
            </ButtonView>
          </div>
        )}
      </div>
    </>
  );
};

export default memo(ObjectItemHome);
