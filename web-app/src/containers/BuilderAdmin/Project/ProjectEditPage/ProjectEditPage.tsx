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
import styles from "./ProjectEditPage.module.scss";
import companyAction from "src/store/actions/CompanyAction";

/* Утилиты */
import { dataURLToBlob, getPublicAddress, isDataURL } from "src/utils/file";
import ObjectCard from "src/components/Project/ObjectCard";
import QuestionDialog from "src/components/Dialog/QuestionModal/QuestionDialog";
import projectAction from "src/store/actions/User/ProjectAction";
import { IObjectModel } from "src/models/Object/IObjectModel";
import CardManager from "src/components/Client/CardManager";
import UserRoute from "src/constants/addresses/routes/user.route";

const ProjectEditPage = () => {
  const { uuid } = useParams();
  const projectSelector = useAppSelector((s) => s.userProjectReducer);
  const dispatch = useAppDispatch();
  const { loading, request, error, clearError } = useHttp();
  const objectsContainerRef = useRef(null);
  const objectsContentRef = useRef(null);
  const { scrollProps, onContainerScroll, setContainerScroll, canScroll } =
    useScrollbar(objectsContainerRef, objectsContentRef);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    if (uuid) {
      dispatch(projectAction.getProject(uuid));
    }
  }, [uuid]);

  useEffect(() => {
    dispatch(messageQueueAction.addMessage(null, "error", error));
    clearError();
  }, [error, clearError]);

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

  const [btnDisabled, setBtnDisabled] = useState(true);

  // Основное изображение проекта
  const [logo, setLogo] = useState<Array<{ data_url: string; file?: File }>>(
    []
  );

  // Данные формы
  const [form, setForm] = useState({
    title: "",
    description: "",
    managers: "",
  });

  useEffect(() => {
    if (projectSelector && projectSelector.data) {
      setSelectIndex(-1);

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
  }, [projectSelector]);

  const onChangeImage = (imageList) => {
    if (imageList.length <= 0) {
      setBtnDisabled(true);
    } else {
      setBtnDisabled(false);
    }

    setLogo(imageList);
  };

  const changeHandler = (key, value) => {
    setBtnDisabled(false);
    setForm({ ...form, [key]: value });
  };

  const onSubmit = () => {
    const imgEdit = !!logo[0].file;

    dispatch(
      // @ts-ignore
      companyAction.projectInfoUpdate(
        {
          uuid: projectSelector.uuid,
          title: form.title,
          description: form.description,
        },
        imgEdit ? logo[0].file : null
      )
    );
  };

  const { handleSubmit, control } = useForm();

  const { errors } = useFormState({
    control,
  });

  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState([]);
  const loadingAutocomplete = open && options?.length === 0;

  useEffect(() => {
    let active = true;

    if (!loadingAutocomplete) {
      return undefined;
    }

    (async () => {
      const response = await request(AdminApi.get_all_users, "POST");

      if (active && response.users) {
        setOptions(response.users);
      }
    })();

    return () => {
      active = false;
    };
  }, [loadingAutocomplete]);

  useEffect(() => {
    if (!open) {
      setOptions([]);
    }
  }, [open]);

  const navigate = useNavigate();
  const toCreateObject = () => {
    window.scrollTo(0, 0);
    navigate(
      `${BuilderAdminRoute.builder_admin}/${BuilderAdminRoute.object_add}/${projectSelector.uuid}`,
      {
        state: {
          description: projectSelector.data?.description,
          logo: [
            {
              data_url: projectSelector.data?.logo,
            },
          ],
          title: projectSelector.data?.title,
          company_uuid: projectSelector.company_uuid,
        },
      }
    );
  };

  const toViewObject = (uuid: string) => {
    window.scrollTo(0, 0);
    navigate(`${UserRoute.ObjectInfo}/${uuid}`);
  };

  const toEditObject = (uuid: string) => {
    window.scrollTo(0, 0);
    dispatch(projectAction.clearObject());
    navigate(
      `${BuilderAdminRoute.builder_admin}/${BuilderAdminRoute.object_edit}/${uuid}`
    );
  };

  const toDeleteObject = (uuid: string) => {
    dispatch(
      companyAction.deleteObject({
        uuid: uuid,
        project_uuid: projectSelector.uuid,
        company_uuid: projectSelector.company_uuid,
      })
    );
  };

  const deleteProject = () => {
    dispatch(
      companyAction.deleteProject(
        {
          project_uuid: projectSelector.uuid,
          company_uuid: projectSelector.company_uuid,
        },
        () => {
          navigate(
            BuilderAdminRoute.builder_admin +
              "/" +
              BuilderAdminRoute.project_list
          );
          window.scrollTo(0, 0);
        }
      )
    );
  };

  return (
    <>
      <form
        className={styles["wrapper-section"]}
        onSubmit={handleSubmit(onSubmit)}
      >
        {/* Обёртка элементов создания проекта */}
        <div className={styles["wrapper-section__item"]}>
          {/* Заголовок создание проекта */}
          <div className={styles["wrapper-section__item-element__column"]}>
            <span className="span__text__black-h3">Редактирование проекта</span>
          </div>

          {/* Секция основных элементов ввода */}
          <div className={styles["wrapper-section__item-element__column"]}>
            <div className={styles["item-element__column"]}>
              <ImageUpload
                value={logo}
                onChange={onChangeImage}
                title={"Изображение *"}
                subtitle={""}
                multiple={false}
                readonly={false}
                titleVisible={true}
              />
              <div className={styles.controlContainer}>
                <span className={styles.controlLabel}>Название *</span>
                <input
                  className={styles.controlInput}
                  required={true}
                  defaultValue={projectSelector.data?.title}
                  onChange={(e) => {
                    changeHandler(
                      "title",
                      e?.target?.value ? e.target.value : e
                    );
                  }}
                />
              </div>
              {/* Карточка информации о менеджере проекта и связь с ним */}
              {projectSelector.manager && (
                <CardManager data={projectSelector.manager} />
              )}
            </div>
            <div className={styles["item-element__column"]}>
              <div className={styles.controlContainer}>
                <span className={styles.controlLabel}>Описание *</span>
                <textarea
                  className={styles.controlTextarea}
                  rows={11}
                  required={true}
                  defaultValue={projectSelector.data?.description}
                  onChange={(e) => {
                    changeHandler(
                      "description",
                      e?.target?.value ? e.target.value : e
                    );
                  }}
                />
              </div>
            </div>
          </div>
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
            <div className={styles["grid-item__right"]}>
              <ButtonWhiteComponent
                clickHandler={toCreateObject}
                title="Добавить объект"
              />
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
                objects={[]}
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
                    editHandler={() => toEditObject(object.uuid)}
                    viewHandler={() => toViewObject(object.uuid)}
                    deleteHandler={() => toDeleteObject(object.uuid)}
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

        <div className={styles["wrapper-section__item__map"]}>
          <div className={styles["wrapper-section__item__map-element"]}>
            <div className={styles["grid-item__left"]}>
              <div className={styles["grid-item__right"]}>
                <ButtonWhiteComponent
                  type="button"
                  title="Удалить проект"
                  clickHandler={() => {
                    setDeleteOpen(true);
                  }}
                />
              </div>
            </div>
            <div className={styles["grid-item__right"]}>
              <ButtonGreenComponent
                type="submit"
                title="Сохранить изменения"
                disabled={btnDisabled}
              />
            </div>
          </div>
        </div>
      </form>
      <QuestionDialog
        text={`Вы действительно хотите удалить проект ${projectSelector.data?.title} ?`}
        subText={`В случае удаления проекта будет удалена вся информация об объектах и квартирах текущего проекта, будьте внимательны`}
        open={deleteOpen}
        setOpen={setDeleteOpen}
        action={deleteProject}
      />
    </>
  );
};

export default React.memo(ProjectEditPage);
