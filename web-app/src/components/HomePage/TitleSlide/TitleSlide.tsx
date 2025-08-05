import { FC, useState, memo, useCallback } from "react";
import styles from "./TitleSlide.module.scss";
import { MenuItem, Select } from "@mui/material";
import Space from "src/components/Space";
import { toast } from "react-toastify";
import { SimpleSvgIcons } from "src/components/icons/SimpleSvgIcons";
import Arrow1DownIc = SimpleSvgIcons.Arrow1DownIc; // @ts-ignore
import mainVideo from "src/resources/videos/main-video.mp4";
import { useNavigate } from "react-router-dom";
import { ButtonTitle } from "./styled";

const TitleSlide: FC<any> = () => {
  const navigate = useNavigate();

  const onProjectSearch = () => {
    window.scrollTo(0, 0);
    navigate("/project-search");
  };

  return (
    <div className={styles.container}>
      <video src={mainVideo} autoPlay loop />
      <div className={styles.content}>
        <div className={styles.title}>
          Хватит сёрфить.
          <br />
          Найди тут и успокойся
        </div>
        <Space h={16} />
        <div className={styles.subtitle}>Поиск недвижимости в Сочи</div>
        <Space h={54} />
        <div className={styles.btn}>
          <ButtonTitle onClick={onProjectSearch}>Поиск</ButtonTitle>
        </div>
      </div>
    </div>
  );
};

export default memo(TitleSlide);
