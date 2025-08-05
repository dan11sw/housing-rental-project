/* Библиотеки */
import React, { FC, useState, useEffect, useCallback, useRef } from 'react';
import { TextField as TextFieldMUI, Autocomplete as AutocompleteMUI } from '@mui/material';
import { useDropzone } from 'react-dropzone';
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate, useLocation } from 'react-router-dom';
import { useFormState, useForm } from 'react-hook-form';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import { v4 as uuidv4 } from 'uuid';

/* Контекст */
import messageQueueAction from 'src/store/actions/MessageQueueAction';
import projectAction from 'src/store/actions/ProjectAction';

/* Компоненты */
import ButtonGreenComponent from 'src/components/UI/Button/ButtonGreenComponent';
import ButtonWhiteComponent from 'src/components/UI/Button/ButtonWhiteComponent';
import ProjectInfo from 'src/components/Company/ProjectInfo/ProjectInfo';
import TemplateTable from 'src/components/TemplateTable';
import LabelSelectComponent from 'src/components/LabelSelectComponent';
import MapSelectObject from 'src/components/Map/MapSelectObject';
import DateSelect from 'src/components/UI/DateSelect';
import TextField from 'src/components/UI/TextField/TextField';
import Select from 'src/components/UI/Select';
import TextFieldControl from 'src/components/UI/TextField/TextFieldControl';

/* Хуки */
import { useAppSelector, useAppDispatch } from 'src/hooks/redux.hook';
import { useMessageToastify } from 'src/hooks/message.toastify.hook';
import useHttp from 'src/hooks/http.hook';

/* Утилиты */
import { Utils } from 'src/utils/utils';

/* Модели */
import { FileLinkModel } from 'src/models/Object/IFileLinkModel';
import { IApartmentModel, ICity, IObjectModel } from 'src/models/Object/IObjectModel';
import { IProjectModel } from 'src/models/Project/IProjectModel';

/* Константы */
import MainApi from 'src/constants/addresses/apis/main.api';
import AdminApi from 'src/constants/addresses/apis/admin.api';
import BuilderAdminRoute from 'src/constants/addresses/routes/builder.admin.route';
import cities from 'src/data/russian-cities.json';
import TimeUploadValue from 'src/constants/values/time.upload.value';

/* Стили */
import styles from './EditObjectPage.module.scss';
import { textStyleDefault } from 'src/styles';
import { root } from 'src/styles';
import ImageUpload from 'src/components/UI/ImageUpload';
import { dataURLToBlob } from 'src/utils/file';
import { ImageListType } from 'react-images-uploading';
import { db } from 'src/database/db';
import ListApartment from 'src/components/BuilderAdmin/Object/CreateObjectPage/ListApartment';
import { ICompanyData } from 'src/models/Project/IProjectResponseModel';

/* Локальные интерфейсы */
interface IEditObjectProps{
    object: IObjectModel;
    project: IProjectModel;
}

/**
 * Функциональный компонент для страницы создания объектов
 * @returns {JSX.Element}
 */
const EditObjectPage = () => {
    const dispatch = useAppDispatch();
    const { loading, request, error, clearError } = useHttp();
    const [modalActive, setModalActive] = useState(false);
    const navigate = useNavigate();
    const message = useMessageToastify();
    const props = (useLocation().state) as IEditObjectProps;
    const [stateUseLink, setStateUseLink] = useState(true);
    const [btnDisabled, setBtnDisabled] = useState(true);
    const [logo, setLogo] = useState<ImageListType>(props.object.images);
    const [form, setForm] = useState({
        title: props.object.title,
        date_delivery: new Date(props.object.date_delivery)
    });
    const [apartments, setApartments] = useState<Array<IApartmentModel>>(props.object.apartments);

    const addApartment = (apartment: IApartmentModel) => {
        setApartments([
            ...apartments,
            apartment
        ]);
        dispatch(messageQueueAction.addMessage(null, "success", "Квартира добавлена"));
    };

    const deleteApartment = (id) => {
        setApartments(apartments.filter((value) => value.id !== id));
        dispatch(messageQueueAction.addMessage(null, "dark", "Квартира удалена"));
    };

    const editApartment = (id, apartment) => {
        const values = apartments;
        const arr = values.indexOf(values.filter((value) => value.id === id)[0]);
        if(arr >= 0){
            values[arr] = apartment;
        }
        setApartments(values);

        dispatch(messageQueueAction.addMessage(null, "success", "Инфомрация о квартире успешно изменена"));
    };

    // Состояния для загрузки файла через ссылку
    const [link, setLink] = useState(props.object.file);

    // Контролеры ошибок
    const { handleSubmit, control } = useForm();
    const { errors } = useFormState({
        control
    });

    const [open, setOpen] = useState(false);
    const [options, setOptions] = useState([]);
    const [cityOptions, setCityOptions] = useState(cities);

    // Город, в котором расположен объект
    const [city, setCity] = useState<ICity | null>(props.object.coords.city);

    // Координаты объекта (latitude; longtitude)
    const [latLng, setLatLng] = useState({
        lat: props.object.coords.lat,
        lng: props.object.coords.lng
    });

    const loadingAutocomplete = open && options?.length === 0;

    const onChangeImage = (value: ImageListType, addUpdatedIndex?: number[] | undefined) => {
        setLogo(value);
    };

    const changeHandler = (key, value) => {
        setForm({ ...form, [key]: value });
    };

    const onSubmit = async () => {
        const data: IObjectModel = {
            id: (props.object.id as number),
            uuid: props.object.uuid,
            ...form,
            date_delivery: form.date_delivery.toISOString(),
            images: logo.map((item) => {
                return {
                    data_url: item.data_url as string
                };
            }),
            /*characteristics: characteristics,
            payment_methods: paymentMethods,
            communications: communications,*/
            coords: {
                city: city as ICity,
                lat: latLng.lat,
                lng: latLng.lng
            },
            //tokens: token,
            file: link, //(stateUseLink) ?
                //FileLinkModel.toString({ link: link, time_value: timeValue, time_key: timeKey })
                //: ((excelFile)? await Utils.readAsUrl(excelFile) : ''),
            is_link: stateUseLink,
            apartments: apartments
        };

        await db.objects.update(props.object.id as number, data);
        dispatch(projectAction.updateObjectInfo(data));
        dispatch(messageQueueAction.addMessage(null, "success", "Объект изменён!"));

        navigate(BuilderAdminRoute.builder_admin + '/' + BuilderAdminRoute.project_create);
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
            const response = await request(AdminApi.get_all_users, 'POST');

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
    const onDrop = useCallback(acceptedFiles => {
        setExcelFile(acceptedFiles[0]);
    }, []);

    // Использование хука useDropzone
    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'application/vnd.ms-excel': ['.xls'],
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
            'application/xml': ['.xml'],
        }
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            {/* Выбор метки на карте для позиционирования объекта */}
            {
                modalActive && (
                    <LabelSelectComponent active={modalActive} setActive={setModalActive}>
                        {
                            city && <MapSelectObject city={city} setActive={setModalActive} setLatLng={setLatLng} style={undefined} />
                        }
                    </LabelSelectComponent>
                )
            }

            {/* Информация о проекте */}
            <ProjectInfo
                logo={(props.project.logo[0].data_url) ? props.project.logo[0].data_url : undefined}
                title={props.project.title}
                description={props.project.description}
            />

            {/* Основная информация об объекте */}
            <div className={styles["block"]}>
                {/* Заголовок формы создания объекта */}
                <div className={styles["block__item"]}>
                    <span className='span__text__black-h3'>Редактирование объекта</span>
                </div>
                <div className={styles["block__item"]}>
                    <div className={styles["block__item-element__img"]}>
                        <ImageUpload
                            title={"Изображение *"}
                            subtitle={''}  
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
                                changeHandler("title", e.target.value)
                            }}
                        />
                        <div>
                            <span className='span__text__gray'>Город *</span>
                            <AutocompleteMUI
                                id="asynchronous-demo"
                                sx={{ width: '18em' }}
                                isOptionEqualToValue={(option, value) => `${option.name}, ${option.district}, ${option.subject}` === `${value.name}, ${value.district}, ${value.subject}`}
                                getOptionLabel={(option) => `${option.name}, ${option.district}, ${option.subject}`}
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
                                            marginTop: '8px',
                                            borderRadius: '0px !important',
                                            border: 'none',
                                            '&:hover fieldset': {
                                                border: '1px solid #424041 !important',
                                                borderRadius: '0px'
                                            },
                                            'fieldset': {
                                                border: '1px solid #424041 !important',
                                                borderRadius: '0px'
                                            },
                                        }}
                                        InputProps={{
                                            ...params.InputProps,
                                            endAdornment: (
                                                <React.Fragment>
                                                    {loading ? <CircularProgress color="inherit" size={20} /> : null}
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
                            value={(latLng.lat && latLng.lng) ? `${latLng.lat.toFixed(10)}; ${latLng.lng.toFixed(10)}` : ""}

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
                    <span className='span__text__black-h3'>Информация о квартирах</span>
                    <ListApartment
                        apartments={apartments}
                        company={{
                            logo: props.project.logo[0].data_url,
                            title: props.project.title
                        } as unknown as ICompanyData}
                        addApartment={addApartment}
                        editApartment={editApartment}
                        deleteApartment={deleteApartment}
                    />
                </div>
                <br/>
                <a
                    style={{
                        textDecoration: 'none'
                    }}
                    href={`${MainApi.main_server}/public/template/template_object.xlsx`}
                    download
                >
                    <ButtonGreenComponent
                        title={"Скачать готовый шаблон"}
                    />
                </a>

                {
                    (!stateUseLink) &&
                    <div className={styles['element__input__column']}>
                        <TextField
                            title="Файл *"
                            placeholder="Название файла"
                            value={(excelFile) ? excelFile.name : ''}
                        />
                        <div
                            style={{
                                alignSelf: 'flex-end'
                            }}
                        >
                            <div
                                {...getRootProps()}
                            >
                                <input {...getInputProps()} />
                                {
                                    isDragActive ?
                                        <span>is drag active</span>
                                        : <ButtonGreenComponent title={"Загрузить файл"} />
                                }
                            </div>
                        </div>
                    </div>
                }

                {
                    (stateUseLink) &&
                    <div className={styles['element__input__column']}>
                        <TextField
                            title="Ссылка на файл"
                            placeholder="Вставьте ссылку на файл"
                            value={link}
                            changeHandler={(e) => {
                                setLink(e.target.value);
                            }}
                        />
                    </div>
                }

                <div className={styles['element__input__column']}>
                    <ButtonWhiteComponent
                        clickHandler={() => {
                            window.scrollTo(0, 0);
                            navigate(BuilderAdminRoute.builder_admin + '/' + BuilderAdminRoute.project_create);
                        }}
                        title={"Назад"}
                    />
                    <ButtonGreenComponent
                        type={'submit'}
                        title={"Сохранить изменения"}
                    />
                </div>
            </div>
        </form>
    )
}

export default React.memo(EditObjectPage);