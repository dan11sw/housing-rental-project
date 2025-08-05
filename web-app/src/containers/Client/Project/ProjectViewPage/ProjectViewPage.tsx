/* Libraries */
import React, { useState, useEffect, useRef } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Controller } from "react-hook-form";
import { useForm, useFormState } from "react-hook-form";

/* Context */
import messageQueueAction from "src/store/actions/MessageQueueAction";

/* Components */
import MapObject from "src/components/Map/MapObject";
import ButtonGreenComponent from "src/components/UI/Button/ButtonGreenComponent";
import ButtonWhiteComponent from "src/components/UI/Button/ButtonWhiteComponent";
import ImageUpload from "src/components/UI/ImageUpload";
import TextFieldControl from "src/components/UI/TextField/TextFieldControl";
import AutocompleteControl from "src/components/UI/Autocomplete/AutocompleteControl";
import HorizontalScrollbar from "src/components/HorizontalScrollbar/HorizontalScrollbar";
import Space from "src/components/Space";

/* Hooks */
import { useAppSelector, useAppDispatch } from "src/hooks/redux.hook";
import useHttp from "src/hooks/http.hook";
import { useScrollbar } from "src/components/HorizontalScrollbar/useScrollbar";

/* DTO */
import ProjectUpdateDto from "src/dtos/project.update-dto";

/* Constants */
import AdminApi from "src/constants/addresses/apis/admin.api";
import BuilderAdminRoute from "src/constants/addresses/routes/builder.admin.route";
import MainApi from "src/constants/addresses/apis/main.api";

/* Styles */
import styles from "./ProjectViewPage.module.scss";

/* Утилиты */
import ObjectCard from "src/components/Project/ObjectCard";
import projectAction from "src/store/actions/User/ProjectAction";
import UserRoute from "src/constants/addresses/routes/user.route";
import { Button } from "@mui/material";
import CardManager from "src/components/Client/CardManager";
import { ImageListType } from "react-images-uploading";
import { IObjectModel } from "src/models/Object/IObjectModel";

/**
 * Страница для просмотра информации о проекте
 * @returns {JSX.Element} Функциональный компонент
 */
const ProjectViewPage = () => {
  const { uuid } = useParams();
  const projectSelector = useAppSelector(
    (selector) => selector.userProjectReducer
  );
  const dispatch = useAppDispatch();
  const { loading, request, error, clearError } = useHttp();
  const objectsContainerRef = useRef(null);
  const objectsContentRef = useRef(null);
  const { scrollProps, onContainerScroll, setContainerScroll, canScroll } =
    useScrollbar(objectsContainerRef, objectsContentRef);

  useEffect(() => {
    dispatch(messageQueueAction.addMessage(null, "error", error));
    clearError();
  }, [error, clearError]);

  useEffect(() => {
    if (uuid) {
      dispatch(projectAction.getProject(uuid));
    }
  }, [uuid]);

  // Индекс выбранного проекта в данный момент времени
  const [selectIndex, setSelectIndex] = useState(-1);
  const setIndex = (index) => {
    if (selectIndex === index) {
      setSelectIndex(-1);
    } else if (projectSelector && projectSelector.objects) {
      setSelectIndex(index);
      setContainerScroll(index * (projectSelector.objects.length + 400));
    }
  };

  // Основное изображение проекта
  const [logo, setLogo] = useState<Array<{ data_url: string }>>([]);

  // Данные формы
  const [form, setForm] = useState({
    title: "",
    description: "",
    managers: "",
  });

  useEffect(() => {
    if (projectSelector && projectSelector.data) {
      setLogo([
        {
          data_url: projectSelector.data.logo || "",
        },
      ]);
      setForm({
        title: projectSelector.data.title,
        description: projectSelector.data.description,
        managers: projectSelector.manager?.email || "",
      });
    }
  }, [projectSelector.data]);

  const { control } = useForm();
  const { errors } = useFormState({
    control,
  });

  const navigate = useNavigate();
  const onObjectNavigate = (uuid: string) => {
    window.scrollTo(0, 0);
    navigate(`${UserRoute.ObjectInfo}/${uuid}`);
  };

  return (
    <div className={styles["wrapper-section"]}>
      {/* Обёртка элементов создания проекта */}
      <div className={styles["wrapper-section__item"]}>
        {/* Заголовок создание проекта */}
        <div className={styles["wrapper-section__item-element__column"]}>
          <span className="span__text__black-h3">Информация о проекте</span>
        </div>

        {/* Секция основных элементов ввода */}
        <div className={styles["wrapper-section__item-element__column"]}>
          <div className={styles["item-element__column"]}>
            <ImageUpload
              value={logo}
              readonly={true}
              titleVisible={false}
              title={""}
              subtitle={""}
              onChange={() => {}}
              multiple={false}
            />
            <div className={styles.titleWrapper}>
              <h2 className={styles.title}>{form.title}</h2>
            </div>
          </div>
          <div className={styles.description}>
            <span>{form.description}</span>
          </div>
        </div>

        {/* Карточка информации о менеджере проекта и связь с ним */}
        {projectSelector.manager && (
          <div className={styles["wrapper-section__item-element__column"]}>
            <CardManager data={projectSelector.manager} />
          </div>
        )}
      </div>

      {/* Секция компонента карты */}
      <div className={styles["wrapper-section__item__map"]}>
        {/* Элементы управления */}
        <div className={styles["wrapper-section__item__map-element"]}>
          <div className={styles["grid-item__left"]}>
            <span className="span__text__black-h4">
              Объекты проекта на карте
            </span>
          </div>
        </div>

        {/* Компонент карты */}
        <div className={styles["wrapper-section__item-element__map"]}>
          {projectSelector.objects.length > 0 && (
            <MapObject
              objects={projectSelector.objects.map((item) => {
                return {
                  ...item,
                  coords: {
                    lat: item.lat,
                    lng: item.lng,
                  },
                } as unknown as IObjectModel;
              })}
              selectObject={selectIndex}
              setIndex={setIndex}
              defaultLatLng={null}
            />
          )}
          {!projectSelector.objects.length && (
            <MapObject
              objects={projectSelector.objects.map((item) => {
                return {
                  ...item,
                  coords: {
                    lat: item.lat,
                    lng: item.lng,
                  },
                } as unknown as IObjectModel;
              })}
              selectObject={selectIndex}
              setIndex={setIndex}
              defaultLatLng={null}
            />
          )}
        </div>
      </div>

      {/* Секция карточек объектов проекта */}
      <div className={styles["wrapper-section__item__map"]}>
        {/* Объекты */}
        <div
          ref={objectsContainerRef}
          className={styles.objectsListSlide}
          onScroll={onContainerScroll}
        >
          <div ref={objectsContentRef} className={styles.contentContainer}>
            {projectSelector.objects.map((it, index) => {
              const object = {
                ...it,
                images: it.images.map((item) => {
                  return {
                    data_url: item.filepath,
                  };
                }),
              };
              return (
                <ObjectCard
                  key={it.id}
                  object={object as unknown as IObjectModel}
                  logo={{
                    data_url: projectSelector.data?.logo || "",
                  }}
                  select={index == selectIndex ? true : false}
                  clickHandler={() => {
                    setIndex(index);
                  }}
                  viewHandler={() => {
                    window.scroll(0, 0);
                    onObjectNavigate(object.uuid);
                  }}
                />
              );
            })}
          </div>
        </div>

        <Space h={8} />

        {/* Горизонтальный скроллбар */}
        <div className={styles.scrollbarContainer}>
          <HorizontalScrollbar
            className={styles.scroll}
            scrollProps={scrollProps}
            setContainerScroll={setContainerScroll}
          />
        </div>
      </div>
      <div className={styles["wrapper-section__item__map"]}></div>
    </div>
  );
};

export default React.memo(ProjectViewPage);
