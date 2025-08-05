/* Библиотеки */
import React, { FC, useState, useEffect, useCallback, useRef } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";

/* Компоненты */
import ButtonWhiteComponent from "src/components/UI/Button/ButtonWhiteComponent";
import ProjectInfo from "src/components/Company/ProjectInfo/ProjectInfo";

/* Хуки */
import { useAppSelector, useAppDispatch } from "src/hooks/redux.hook";
import { useMessageToastify } from "src/hooks/message.toastify.hook";
import useHttp from "src/hooks/http.hook";

/* Модели */
import { IApartmentModel } from "src/models/Object/IObjectModel";

/* Стили */
import styles from "./ObjectViewPage.module.scss";
import ImageUpload from "src/components/UI/ImageUpload";
import { getPublicAddress } from "src/utils/file";
import { ImageListType } from "react-images-uploading";
import ListApartment from "src/components/BuilderAdmin/Object/CreateObjectPage/ListApartment";
import projectAction from "src/store/actions/User/ProjectAction";
import { IDataURLModel } from "src/models/Image/IImageModel";
import CardManager from "src/components/Client/CardManager";
import { ICompanyData } from "src/models/Project/IProjectResponseModel";

/**
 * Функциональный компонент для страницы создания объектов
 * @returns {JSX.Element}
 */
const ObjectViewPage = () => {
  const { uuid } = useParams();
  const objectSelector = useAppSelector((s) => s.userObjectReducer);
  const dispatch = useAppDispatch();
  const { loading, request, error, clearError } = useHttp();
  const [modalActive, setModalActive] = useState(false);
  const navigate = useNavigate();
  const message = useMessageToastify();

  const [stateUseLink, setStateUseLink] = useState(true);
  const [btnDisabled, setBtnDisabled] = useState(true);
  const [logo, setLogo] = useState<ImageListType>([]);

  useEffect(() => {
    if (uuid) {
      dispatch(projectAction.getObject(uuid));
    }
  }, [uuid]);

  useEffect(() => {
    if (objectSelector.images) {
      setLogo(
        objectSelector.images.map((item) => {
          return {
            data_url: item.filepath,
          };
        })
      );
    }
  }, [objectSelector.images]);

  // Состояния для загрузки файла через ссылку
  const [link, setLink] = useState(objectSelector.link);

  useEffect(() => {
    message(error, "error");
    clearError();
  }, [error, message, clearError]);

  return (
    <div className={styles.container}>
      {/* Информация о проекте */}
      <ProjectInfo
        logo={getPublicAddress(objectSelector.project?.data?.logo)}
        title={objectSelector.project?.data?.title}
        description={objectSelector.project?.data?.description}
      />

      {objectSelector.project && objectSelector.project.manager && (
        <CardManager data={objectSelector.project.manager} />
      )}

      {/* Основная информация об объекте */}
      <div className={styles["block"]}>
        {/* Заголовок формы создания объекта */}
        <div className={styles["block__item"]}>
          <span className={styles.blockTitle}>Информация о объекте</span>
        </div>
        <div className={styles["block__item"]}>
          <div className={styles["block__item-element__img"]}>
            <ImageUpload
              title={"Изображения объекта"}
              subtitle={""}
              value={logo}
              onChange={() => {}}
              multiple={true}
              readonly={true}
              titleVisible={false}
            />
          </div>
          <div className={styles["block__item-element"]}>
            <span className={styles.title}>{objectSelector.title}</span>
          </div>
        </div>
      </div>

      {/* Информация о квартирах */}
      <div className={styles["block"]}>
        <div className={styles["block__item"]}>
          <span className={styles.blockTitle}>Информация о квартирах</span>
        </div>
        <div className={styles["block__item"]}>
          <ListApartment
            apartments={
              objectSelector?.apartments.map((item) => {
                return {
                  id: item.id,
                  title: item.title,
                  uuid: item.uuid,
                  description: item.description,
                  address: item.address,
                  price_all: item.price_all,
                  price_km: item.price_km,
                  images: item.images.map((subItem) => {
                    return {
                      data_url: subItem.filepath,
                    } as IDataURLModel;
                  }),
                } as IApartmentModel;
              }) || []
            }
            company={
              {
                logo: getPublicAddress(
                  objectSelector.project?.company_data?.logo
                ),
                title: objectSelector.project?.company_data?.title || "",
                uuid: objectSelector.project?.company_uuid,
              } as unknown as ICompanyData
            }
            addApartment={() => {}}
            editApartment={() => {}}
            deleteApartment={() => {}}
            readonly={true}
          />
        </div>
        <br />
        <div className={styles["element__input__column"]}>
          <span className={styles.reference}>
            Ссылка: {objectSelector.link}
          </span>
        </div>

        <div className={styles["element__input__column"]}>
          <ButtonWhiteComponent
            clickHandler={() => {
              window.scrollTo(0, 0);
              navigate("/project/info/" + objectSelector.project?.uuid);
            }}
            title={"Назад"}
          />
        </div>
      </div>
    </div>
  );
};

export default React.memo(ObjectViewPage);
