/* Библиотеки */
import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  TextField as TextFieldMUI,
  Autocomplete as AutocompleteMUI,
} from "@mui/material";
import { useDropzone } from "react-dropzone";
import CircularProgress from "@mui/material/CircularProgress";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { useFormState, useForm } from "react-hook-form";

/* Контекст */
import messageQueueAction from "src/store/actions/MessageQueueAction";

/* Компоненты */
import ButtonGreenComponent from "src/components/UI/Button/ButtonGreenComponent";
import ButtonWhiteComponent from "src/components/UI/Button/ButtonWhiteComponent";
import ProjectInfo from "src/components/Company/ProjectInfo/ProjectInfo";
import LabelSelectComponent from "src/components/LabelSelectComponent";
import MapSelectObject from "src/components/Map/MapSelectObject";
import DateSelect from "src/components/UI/DateSelect";
import TextField from "src/components/UI/TextField/TextField";

/* Хуки */
import { useAppSelector, useAppDispatch } from "src/hooks/redux.hook";
import { useMessageToastify } from "src/hooks/message.toastify.hook";
import useHttp from "src/hooks/http.hook";

/* Модели */
import {
  IApartmentModel,
  ICity,
  IObjectModel,
} from "src/models/Object/IObjectModel";
import { IProjectModel } from "src/models/Project/IProjectModel";

/* Константы */
import MainApi from "src/constants/addresses/apis/main.api";
import AdminApi from "src/constants/addresses/apis/admin.api";
import BuilderAdminRoute from "src/constants/addresses/routes/builder.admin.route";
import cities from "src/data/russian-cities.json";

/* Стили */
import styles from "./EEditObjectPage.module.scss";
import { textStyleDefault } from "src/styles";
import { root } from "src/styles";
import ImageUpload from "src/components/UI/ImageUpload";
import { dataURLToBlob, getPublicAddress } from "src/utils/file";
import { ImageListType } from "react-images-uploading";
import { db } from "src/database/db";
import ListApartment from "src/components/BuilderAdmin/Object/CreateObjectPage/ListApartment";
import { ICompanyData } from "src/models/Project/IProjectResponseModel";
import projectAction from "src/store/actions/User/ProjectAction";
import companyAction from "src/store/actions/CompanyAction";
import CircularWithValueLabel from "src/components/UI/CircularWithValueLabel";

/* Локальные интерфейсы */
interface IEditObjectProps {
  object: IObjectModel;
  project: IProjectModel;
}

/**
 * Функциональный компонент для страницы создания объектов
 * @returns {JSX.Element}
 */
const EEditObjectPage = () => {
  const { uuid } = useParams();
  const dispatch = useAppDispatch();
  const objectSelector = useAppSelector((s) => s.userObjectReducer);
  const companySelector = useAppSelector((s) => s.companyReducer);
  const { loading, request, error, clearError } = useHttp();
  const [modalActive, setModalActive] = useState(false);
  const navigate = useNavigate();
  const message = useMessageToastify();
  const [stateUseLink, setStateUseLink] = useState(true);
  const [btnDisabled, setBtnDisabled] = useState(true);
  const [logo, setLogo] = useState<ImageListType>([]);
  const [form, setForm] = useState({
    title: "",
    date_delivery: new Date(),
  });
  const [apartments, setApartments] = useState<Array<IApartmentModel>>([]);

  useEffect(() => {
    if (uuid) {
      dispatch(projectAction.getObject(uuid));
    }
  }, [uuid]);

  const addApartment = (apartment: IApartmentModel) => {
    dispatch(
      companyAction.addApartment(
        {
          object_uuid: objectSelector.uuid,
          title: apartment.title,
          description: apartment.description,
          price_all: apartment.price_all,
          price_km: apartment.price_km,
          address: apartment.address,
        },
        apartment.images
      )
    );
  };

  const deleteApartment = (uuid: string) => {
    dispatch(
      companyAction.deleteApartment({
        uuid: uuid,
        object_uuid: objectSelector.uuid,
        project_uuid: objectSelector.project?.uuid,
        company_uuid: objectSelector.project?.company_uuid,
      })
    );
  };

  const editApartment = (id, apartment: IApartmentModel) => {
    const values = apartments;
    let localApartment: IApartmentModel | null = null;
    const arr = values.indexOf(values.filter((value) => value.id === id)[0]);
    if (arr >= 0) {
      localApartment = values[arr];
    }

    if(!localApartment){
      return;
    }

    // Общие данные о квартире
    const data = {
      uuid: localApartment.uuid,
      title: apartment.title,
      description: apartment.description,
      price_all: apartment.price_all,
      price_km: apartment.price_km,
      address: apartment.address,
      object_uuid: objectSelector.uuid,
    };

    // Определение изображений, которые будут удалены из квартиры
    const deleteImages: Array<string> = [];

    for (let i = 0; i < localApartment.images.length; i++) {
      const image = localApartment.images[i];
      if (
        !apartment.images.find((item) => {
          return item.data_url === image.data_url;
        })
      ) {
        const sepArr = image.data_url.split("/");
        deleteImages.push(sepArr[sepArr.length - 1]);
      }
    }

    // Определение изображений, которые будут добавлены в квартиру
    const addImages = apartment.images.filter((value) => {
      return value.file;
    });

    dispatch(companyAction.updateApartment(data, addImages, deleteImages, {
      company_uuid: objectSelector.project?.company_uuid,
      project_uuid: objectSelector.project?.uuid
    }));
  };

  // Состояния для загрузки файла через ссылку
  const [link, setLink] = useState("");

  // Контролеры ошибок
  const { handleSubmit, control } = useForm();
  const { errors } = useFormState({
    control,
  });

  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState([]);
  const [cityOptions, setCityOptions] = useState(cities);

  // Город, в котором расположен объект
  const [city, setCity] = useState<ICity | null>(null);

  // Координаты объекта (latitude; longtitude)
  const [latLng, setLatLng] = useState({
    lat: 0,
    lng: 0,
  });

  const toEditProject = () => {
    window.scrollTo(0, 0);
    navigate(`${BuilderAdminRoute.builder_admin}/${BuilderAdminRoute.project_edit}/${objectSelector.project?.uuid}`);
  }

  const loadingAutocomplete = open && options?.length === 0;

  const onChangeImage = (
    value: ImageListType,
    addUpdatedIndex?: number[] | undefined
  ) => {
    setLogo(value);
  };

  const changeHandler = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const onSubmit = async () => {
    if (logo.length === 0) {
      dispatch(
        messageQueueAction.addMessage(
          null,
          "error",
          "Необходимо добавить изображения объекта"
        )
      );
      return;
    }

    // Получение данных с формы
    const data = {
      uuid: objectSelector.uuid,
      project_uuid: objectSelector.project?.uuid,
      title: form.title,
      date_delivery: form.date_delivery,
      lat: latLng.lat,
      lng: latLng.lng,
      link: link,
    };

    // Определение изображений, которые будут удалены из проекта
    const deleteImages: Array<string> = [];

    for (let i = 0; i < objectSelector.images.length; i++) {
      const image = objectSelector.images[i];
      if (
        !logo.find((item) => {
          return item.data_url === image.filepath;
        })
      ) {
        const sepArr = image.filepath.split("/");
        deleteImages.push(sepArr[sepArr.length - 1]);
      }
    }

    // Определение изображений, которые будут добавлены в проект
    const addImages = logo.filter((value) => {
      return value.file;
    });

    dispatch(companyAction.updateObject(data, addImages, deleteImages, toEditProject));
  };

  useEffect(() => {
    message(error, "error");
    clearError();
  }, [error, message, clearError]);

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

  useEffect(() => {
    if (btnDisabled) {
      let countExists = 0;

      for (var key of Object.keys(form)) {
        if (form[key].length > 0) {
          countExists++;
        }
      }

      if (countExists >= 1) {
        setBtnDisabled(false);
      }
    }
  }, [form]);

  const [excelFile, setExcelFile] = useState<File | null>(null);
  const onDrop = useCallback((acceptedFiles) => {
    setExcelFile(acceptedFiles[0]);
  }, []);

  // Использование хука useDropzone
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/vnd.ms-excel": [".xls"],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [
        ".xlsx",
      ],
      "application/xml": [".xml"],
    },
  });

  useEffect(() => {
    if (objectSelector.date_delivery.length > 0) {
      setForm({
        title: objectSelector.title,
        date_delivery: new Date(objectSelector.date_delivery),
      });
      setLogo(
        objectSelector.images.map((item) => {
          return {
            data_url: item.filepath,
          };
        })
      );
      setLink(objectSelector.link);
      setLatLng({
        lat: objectSelector.lat,
        lng: objectSelector.lng,
      });
      setApartments(
        objectSelector.apartments.map((item) => {
          return {
            id: item.id,
            uuid: item.uuid,
            title: item.title,
            description: item.description,
            address: item.address,
            price_all: item.price_all,
            price_km: item.price_km,
            images: item.images.map((item) => {
              return {
                data_url: item.filepath,
              };
            }),
          } as unknown as IApartmentModel;
        })
      );
    }
  }, [objectSelector]);

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(companySelector.progress);
  }, [companySelector.progress]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.container}>
      {companySelector.isLoading && (
        <CircularWithValueLabel progress={progress} />
      )}

      {/* Выбор метки на карте для позиционирования объекта */}
      {modalActive && (
        <LabelSelectComponent active={modalActive} setActive={setModalActive}>
          {city && (
            <MapSelectObject
              city={city}
              setActive={setModalActive}
              setLatLng={setLatLng}
              style={undefined}
            />
          )}
        </LabelSelectComponent>
      )}

      {/* Информация о проекте */}
      <ProjectInfo
        logo={objectSelector.project?.data?.logo || undefined}
        title={objectSelector.project?.data?.title}
        description={objectSelector.project?.data?.description}
      />

      {/* Основная информация об объекте */}
      <div className={styles["block"]}>
        {/* Заголовок формы создания объекта */}
        <div className={styles["block__item"]}>
          <span className="span__text__black-h3">Редактирование объекта</span>
        </div>
        <div className={styles["block__item"]}>
          <div className={styles["block__item-element__img"]}>
            <ImageUpload
              title={"Изображение *"}
              subtitle={""}
              value={logo}
              onChange={onChangeImage}
              multiple={true}
              readonly={false}
              titleVisible={true}
            />
          </div>
          <div className={styles["block__item-element"]}>
            <TextField
              title={"Название *"}
              placeholder={"Название объекта"}
              required={true}
              value={form.title}
              changeHandler={(e) => {
                changeHandler("title", e.target.value);
              }}
            />
            <div>
              <span className="span__text__gray">Город *</span>
              <AutocompleteMUI
                id="asynchronous-demo"
                sx={{ width: "18em" }}
                isOptionEqualToValue={(option, value) =>
                  `${option.name}, ${option.district}, ${option.subject}` ===
                  `${value.name}, ${value.district}, ${value.subject}`
                }
                getOptionLabel={(option) =>
                  `${option.name}, ${option.district}, ${option.subject}`
                }
                options={cityOptions}
                loading={loading}
                value={city}
                onChange={(e, value) => {
                  setCity(value);
                }}
                renderInput={(params) => (
                  // @ts-ignore
                  <TextFieldMUI
                    {...params}
                    sx={{
                      marginTop: "8px",
                      borderRadius: "0px !important",
                      border: "none",
                      "&:hover fieldset": {
                        border: "1px solid #424041 !important",
                        borderRadius: "0px",
                      },
                      fieldset: {
                        border: "1px solid #424041 !important",
                        borderRadius: "0px",
                      },
                    }}
                    InputProps={{
                      ...params.InputProps,
                      endAdornment: (
                        <React.Fragment>
                          {loading ? (
                            <CircularProgress color="inherit" size={20} />
                          ) : null}
                          {params.InputProps.endAdornment}
                        </React.Fragment>
                      ),
                    }}
                  />
                )}
              />
            </div>

            <TextField
              title={"Координаты *"}
              placeholder={"Выбрать latiitude; longtitude"}
              autocomplete={"off"}
              required={true}
              value={
                latLng.lat && latLng.lng
                  ? `${latLng.lat.toFixed(10)}; ${latLng.lng.toFixed(10)}`
                  : ""
              }
              clickHandler={() => {
                setModalActive(true);
              }}
            />
            <DateSelect
              title={"Дата сдачи"}
              value={form.date_delivery}
              changeHandler={(date) => changeHandler("date_delivery", date)}
              placeholder={"Дата сдачи"}
            />
          </div>
        </div>
      </div>

      {/* Информация о квартирах */}
      <div className={styles["block"]}>
        <div className={styles["block__item"]}>
          <span className="span__text__black-h3">Информация о квартирах</span>
          <ListApartment
            apartments={apartments}
            company={
              {
                logo: getPublicAddress(
                  objectSelector.project?.company_data?.logo
                ),
                title: objectSelector.project?.company_data?.title,
              } as unknown as ICompanyData
            }
            addApartment={addApartment}
            editApartment={editApartment}
            deleteApartment={deleteApartment}
          />
        </div>
        <br />
        {/*
         <a
          style={{
            textDecoration: "none",
          }}
          href={`${MainApi.main_server}/public/template/template_object.xlsx`}
          download
        >
          <ButtonGreenComponent title={"Скачать готовый шаблон"} />
        </a>
        */}

        {!stateUseLink && (
          <div className={styles["element__input__column"]}>
            <TextField
              title="Файл *"
              placeholder="Название файла"
              value={excelFile ? excelFile.name : ""}
            />
            <div
              style={{
                alignSelf: "flex-end",
              }}
            >
              <div {...getRootProps()}>
                <input {...getInputProps()} />
                {isDragActive ? (
                  <span>is drag active</span>
                ) : (
                  <ButtonGreenComponent title={"Загрузить файл"} />
                )}
              </div>
            </div>
          </div>
        )}

        {stateUseLink && (
          <div className={styles["element__input__column"]}>
            <TextField
              title="Ссылка на файл"
              placeholder="Вставьте ссылку на файл"
              value={link}
              changeHandler={(e) => {
                setLink(e.target.value);
              }}
            />
          </div>
        )}

        <div className={styles["element__input__column"]}>
          <ButtonWhiteComponent
            clickHandler={() => {
              window.scrollTo(0, 0);
              navigate(
                BuilderAdminRoute.builder_admin +
                  "/" +
                  BuilderAdminRoute.project_edit +
                  "/" +
                  objectSelector.project?.uuid
              );
            }}
            title={"Назад"}
          />
          <ButtonGreenComponent type={"submit"} title={"Сохранить изменения"} />
        </div>
      </div>
    </form>
  );
};

export default React.memo(EEditObjectPage);
