/* Библиотеки */
import React, { FC, useRef } from "react";
import styled from "styled-components";
import DeleteIcon from "@mui/icons-material/Delete";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";

/* Компоненты */
import GalleryHorizontalScrollbar from "src/components/GalleryHorizontalScrollbar/GalleryHorizontalScrollbar";

/* Хуки */
import { useGalleryScrollbar } from "src/components/GalleryHorizontalScrollbar/useGalleryScrollbar";

/* Ресурсы */
import buildingDefault from "src/resources/images/building-default.png";

/* Утилиты */
import { WordUtils } from "src/utils/word-utils";
import { ReactUtils } from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;

/* Стили */
import css from "./ObjcectCard.module.scss";

/* Типы */
import { empty } from "src/types/empty";

/* Модели */
import { IObjectModel } from "src/models/Object/IObjectModel";
import { getDateLocale } from "src/utils/date";
import { IDataURLModel } from "src/models/Image/IImageModel";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";

export type IObjectCardProps = {
  object: IObjectModel;
  count_objects?: number;
  logo?: IDataURLModel | empty;
  select: boolean;
  clickHandler?: () => void;
  viewHandler?: () => void;
  deleteHandler?: () => void;
  editHandler?: () => void;
};

const execFunc = (func: (() => void) | undefined | null) => {
  if (func) {
    func();
  }
};

/**
 * Компонент для информации об объекте
 * @param {IObjectCardProps} param0 Параметры функционального компонента
 * @returns {FC<IObjectCardProps>} Функциональный компонент
 */
const ObjectCard: FC<IObjectCardProps> = ({
  object,
  count_objects,
  logo,
  select,
  clickHandler,
  viewHandler,
  deleteHandler,
  editHandler,
}) => {
  object.images ??= [{ data_url: buildingDefault }];

  const elementCount = object.images.length;
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const {
    galleryScrollProps: scrollProps,
    onContainerScroll,
    setContainerScroll,
    scrollToElementByIndex,
    canScroll,
  } = useGalleryScrollbar(containerRef, contentRef, elementCount);

  return (
    <div
      className={css.frame}
      style={{
        border: select ? "blue 2px solid" : "2px solid #424041",
      }}
      onClick={(e) => {
        execFunc(clickHandler);
      }}
    >
      <div className={css.ui}>
        {viewHandler && (
          <Tooltip title="View">
            <IconButton onClick={viewHandler}>
              <VisibilityIcon />
            </IconButton>
          </Tooltip>
        )}
        {editHandler && (
          <Tooltip describeChild title="Edit">
            <IconButton onClick={editHandler}>
              <EditIcon />
            </IconButton>
          </Tooltip>
        )}
        {deleteHandler && (
          <Tooltip title="Delete">
            <IconButton onClick={deleteHandler}>
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        )}
      </div>
      <div
        className={css.imagesFrame}
        ref={containerRef}
        onScroll={onContainerScroll}
      >
        <div className={css.contentContainer} ref={contentRef}>
          {object.images.map((it) => (
            <div key={Math.random()} className={css.imageContainer}>
              <img
                className={css.imageBgc}
                src={it.data_url}
                alt={"Building"}
              />
              <div className={css.blur} />
              <img className={css.image} src={it.data_url} alt={"Building"} />
            </div>
          ))}
        </div>
      </div>

      <div className={css.controlElementsContainer}>
        {canScroll && (
          <GalleryHorizontalScrollbar
            className={css.scroll}
            scrollProps={scrollProps}
            setContainerScroll={setContainerScroll}
            scrollToElementByIndex={scrollToElementByIndex}
          />
        )}
      </div>

      {logo && (
        <img className={css.logo} src={logo.data_url} alt="Builder Logo" />
      )}

      <div className={css.name}>{object.title}</div>
      {object.date_delivery && (
        <div className={css.year}>
          Сдача {getDateLocale(object.date_delivery as string)}
        </div>
      )}
      {count_objects && (
        <div className={css.count}>
          {count_objects} {WordUtils.objectsPlural(count_objects)}
        </div>
      )}
    </div>
  );
};

export default ReactMemoTyped(ObjectCard);
