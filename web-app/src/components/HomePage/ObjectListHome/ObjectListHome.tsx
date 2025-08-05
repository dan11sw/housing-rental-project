import { FC, memo, useEffect, useRef } from "react";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { Pagination } from "swiper/modules";
import styles from "./ObjectListHome.module.css";
import { useAppSelector } from "src/hooks/redux.hook";
import ObjectItemHome from "../ObjectItemHome";
import classNames from "classnames";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { IconButton } from "@mui/material";
import { IconButtonArrow } from "./styled";

export interface IObjectListHomeProps {
  select: number;
  setIndex: (number) => void;
}

const ObjectListHome: FC<IObjectListHomeProps> = ({ select, setIndex }) => {
  const filterHomeSelector = useAppSelector((s) => s.userFilterHomeReducer);
  const swiperRef = useRef(null);

  useEffect(() => {
    if (select >= 0 && swiperRef && swiperRef.current) {
      // @ts-ignore
      swiperRef.current.swiper.slideTo(select);
    }
  }, [select]);

  const toPrevSlide = () => {
    if (!swiperRef || !swiperRef.current) {
      return;
    }

    // @ts-ignore
    swiperRef.current.swiper.slidePrev();
  };

  const toNextSlide = () => {
    if (!swiperRef || !swiperRef.current) {
      return;
    }

    // @ts-ignore
    swiperRef.current.swiper.slideNext();
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.controls}>
          <IconButtonArrow onClick={toPrevSlide}>
            <ArrowForwardIosIcon
              sx={{
                color: "black",
                transform: "rotate(180deg);",
              }}
            />
          </IconButtonArrow>
          <IconButtonArrow onClick={toNextSlide}>
            <ArrowForwardIosIcon
              sx={{
                color: "black",
              }}
            />
          </IconButtonArrow>
        </div>
        <Swiper
          ref={swiperRef}
          // @ts-ignore
          slidesPerView={5}
          spaceBetween={64}
          pagination={{
            clickable: true,
          }}
          className={styles.customSwiper}
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 0
            },
            480: {
                slidesPerView: 2,
                spaceBetween: 64
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 64
            },
            1280: {
                slidesPerView: 5,
                spaceBetween: 64
            }
        }}
        >
          {filterHomeSelector.objects.map((item, index) => {
            return (
              <SwiperSlide key={item.id}>
                <ObjectItemHome
                  data={item}
                  select={index === select}
                  clickHandler={() => {
                    setIndex(index);
                  }}
                />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </>
  );
};

export default memo(ObjectListHome);
