/* Библиотеки */
import React, { useState, useEffect, useRef } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate } from 'react-router-dom';
import { useFormState, useForm, Controller } from 'react-hook-form';

/* Контекст */
import projectAction from 'src/store/actions/ProjectAction';
import companyAction from 'src/store/actions/CompanyAction';
import { authSlice } from 'src/store/reducers/AuthSlice';
import messageQueueAction from 'src/store/actions/MessageQueueAction';

/* Компоненты */
import ButtonGreenComponent from 'src/components/UI/Button/ButtonGreenComponent';
import ButtonWhiteComponent from 'src/components/UI/Button/ButtonWhiteComponent';
import ImageUpload from 'src/components/UI/ImageUpload';
import TextFieldControl from 'src/components/UI/TextField/TextFieldControl';
import ObjectCard from 'src/components/Project/ObjectCard';
import AutocompleteControl from 'src/components/UI/Autocomplete/AutocompleteControl';
import HorizontalScrollbar from 'src/components/HorizontalScrollbar/HorizontalScrollbar';
import Space from 'src/components/Space';
import MapObject from 'src/components/Map/MapObject';
import { Autocomplete as AutocompleteMUI, TextField, TextField as TextFieldMUI } from '@mui/material';

/* Хуки */
import { useAppSelector, useAppDispatch } from 'src/hooks/redux.hook';
import { useMessageToastify } from 'src/hooks/message.toastify.hook';
import useHttp from 'src/hooks/http.hook';
import { useScrollbar } from 'src/components/HorizontalScrollbar/useScrollbar';

/* Утилиты */
import { dataURLToBlob, isDataURL } from 'src/utils/file';

/* Константы */
import BuilderAdminRoute from 'src/constants/addresses/routes/builder.admin.route';
import CompanyApi from 'src/constants/addresses/apis/company.api';
import AdminApi from 'src/constants/addresses/apis/admin.api';

/* Стили */
import styles from './CreateProjectPage.module.scss';

/* Ресурсы */
import { navigateTo } from 'src/utils/navigator';
import { db, deleteDatabase, deleteProjects, resetDatabase } from 'src/database/db';
import { useLiveQuery } from 'dexie-react-hooks';
import cities from 'src/data/russian-cities.json';
import CircularIndeterminate from 'src/components/UI/CircularIndeterminate';
import LinearWithValueLabel from 'src/components/UI/LinearWithValueLabel';
import CircularWithValueLabel from 'src/components/UI/CircularWithValueLabel';

/**
 * Страница создания нового проекта
 * @returns { JSX.Element }
 */
const CreateProjectPage = () => {
    const { loading, request, error, clearError } = useHttp();

    // Навигация
    const navigate = useNavigate();

    // Селекторы
    const userSelector = useAppSelector((state) => state.userReducer);
    const projectSelector = useAppSelector((state) => state.projectReducer);
    const companySelector = useAppSelector((state) => state.companyReducer);

    // Dispatcher
    const dispatch = useAppDispatch();

    // Хук для вывода сообщений на экран
    const message = useMessageToastify();

    // Ссылки для работы контейнера объектов
    const objectsContainerRef = useRef(null);
    const objectsContentRef = useRef(null);

    // Использование хука для скроллбара
    const { scrollProps, onContainerScroll, setContainerScroll, canScroll } = useScrollbar(objectsContainerRef, objectsContentRef);

    // Инициализация объектов для взаимодействия с IndexedDB
    const objects = useLiveQuery(() => db.objects.toArray());

    const project = useLiveQuery(async () => {
        const data = await db.projects.toArray();
        return (data.length >= 0) ? data[data.length - 1] : 0;
    });

    const projects = useLiveQuery(async () => {
        const data = await db.projects.toArray();

        if (data.length === 0) {
            await db.projects.add({
                title: '',
                description: '',
                logo: []
            });
            return null;
        }

        const item = data[data.length - 1];

        Object.entries(item).forEach(async ([key, value]) => {
            dispatch(projectAction.setItemProjectInfo(key, value));
        });

        return item;
    });

    const [cityOptions, setCityOptions] = useState(cities);

    // Город, в котором расположен объект
    const [city, setCity] = useState(cities.find(o => o.name === 'Иркутск'));

    // Координаты объекта (latitude; longtitude)
    const [latLng, setLatLng] = useState({
        lat: 0,
        lng: 0
    });

    useEffect(() => {
        if (projectSelector.objects.length <= 0) {
            objects?.map((item) => {
                dispatch(projectAction.addObjectInfo(item));
            });
        }
    }, [objects]);

    const [btnDisabled, setBtnDisabled] = useState(true);

    const [open, setOpen] = useState(false);
    const [options, setOptions] = useState([]);
    const loadingAutocomplete = open && options?.length === 0;

    const { handleSubmit, control } = useForm();

    const { errors } = useFormState({
        control
    });

    useEffect(() => {
        dispatch(messageQueueAction.addMessage(null, "error", error));
        clearError();
    }, [error, message, clearError]);

    /**
     * Обновление главного изображения
     * @param {*} imageList Список изображений
     * @param {*} addUpdateIndex Добавление индекса для обновления
     */
    const onChangeImage = async (imageList, addUpdateIndex) => {
        if (imageList.length > 0) {
            setBtnDisabled(false);
        } else {
            setBtnDisabled(true);
        }

        const file = imageList.map((item) => {
            return {
                data_url: item.data_url
            }
        });

        await db.projects.update(project.id, {
            logo: file
        });

        dispatch(projectAction.setItemProjectInfo("logo", file));
    };

    /**
     * Обработка изменения значения в projectSelector
     * @param {*} key Ключ
     * @param {*} value Значение
     */
    const changeHandler = async (key, value) => {
        let input = value;
        if (typeof (value) !== "string") {
            input = '';
        }

        await db.projects.update(project.id, {
            [key]: input
        });
        dispatch(projectAction.setItemProjectInfo(key, input));
    };

    const toProjectList = async () => {
        window.scrollTo(0, 0);
        navigate(`${BuilderAdminRoute.builder_admin}/${BuilderAdminRoute.project_list}`);
    };

    /**
     * Создание нового проекта
     * @returns 
     */
    const onSubmit = () => {
        const lenZero = [
            projectSelector.logo.length === 0,
            projectSelector.title.length === 0,
            projectSelector.description.length === 0,
            projectSelector.manager.length === 0
        ];

        for (let i = 0; i < lenZero.length; i++) {
            if (lenZero[i]) {
                dispatch(messageQueueAction.addMessage(null, "error", "Необходимо заполнить информацию о проекте"));
                return;
            }
        }


        let file = projectSelector.logo[0];

        if ((file)
            && (Object.keys(file).length >= 1)
            && (Object.getPrototypeOf(file) === Object.prototype)
            && (!isDataURL(file.data_url))) {
            file = dataURLToBlob(projectSelector.logo[0].data_url);
        } else {
            file = null;
        }

        // Отправка запроса на сервер с целью создания проекта
        dispatch(companyAction.createProject(
            {
                title: projectSelector.title,
                description: projectSelector.description,
                manager: {
                    email: projectSelector.manager
                },
                uuid: userSelector.company?.uuid
            },
            file,
            objects,
            toProjectList
        ));
    };

    useEffect(() => {
        let active = true;

        if (!loadingAutocomplete) {
            return undefined;
        }

        (async () => {
            const response = await request(AdminApi.get_all_users, 'POST');

            if (active && response.users) {
                setOptions(response.users.map((item) => {
                    return item.email;
                }));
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

    /**
     * Перенаправление в функционал добавления нового объекта
     * @returns 
     */
    const handleCreateObject = () => {
        console.log(projectSelector);
        if ((projectSelector.title.length <= 0)
            || (projectSelector.logo.length <= 0)
            || (projectSelector.description.length <= 0)
            || (projectSelector.manager.length <= 0)) {
            dispatch(messageQueueAction.addMessage(null, "error", "Необходимо заполнить информацию о проекте!"));

            return;
        }

        navigateTo(() => {
            navigate(
                (BuilderAdminRoute.builder_admin + "/" + BuilderAdminRoute.project_add_object),
                {
                    state: {
                        title: projectSelector.title,
                        description: projectSelector.description,
                        logo: projectSelector.logo
                    }
                }
            )
        });
    };

    // Индекс выбранного проекта в данный момент времени
    const [selectIndex, setSelectIndex] = useState(-1);
    const setIndex = (index) => {
        if (selectIndex === index) {
            setSelectIndex(-1);
        } else {
            setSelectIndex(index);
            setContainerScroll(index * (projectSelector.objects.length + 400));
        }
    };

    const [progress, setProgress] = React.useState(0);

    React.useEffect(() => {
        setProgress(companySelector.progress);
    }, [companySelector.progress]);

    return (
        <>
            <form className={styles["wrapper-section"]} onSubmit={handleSubmit(onSubmit)}>
                {
                    companySelector.isLoading && <CircularWithValueLabel progress={progress} />
                }
                { /* Обёртка элементов создания проекта */}
                <div className={styles["wrapper-section__item"]}>

                    { /* Заголовок создание проекта */}
                    <div className={styles["wrapper-section__item-element__column"]}>
                        <span className='span__text__black-h3'>Создание проекта</span>
                    </div>

                    { /* Секция основных элементов ввода */}
                    <div className={styles["wrapper-section__item-element__column"]}>
                        <div className={styles["item-element__column"]}>
                            <ImageUpload
                                value={projectSelector.logo}
                                onChange={onChangeImage}
                            />
                            <div className={styles.controlContainer}>
                                <span className={styles.controlLabel}>Название *</span>
                                <input
                                    className={styles.controlInput}
                                    required={true}
                                    defaultValue={projectSelector.title}
                                    onChange={(e) => {
                                        changeHandler("title", (e?.target?.value) ? e.target.value : e);
                                    }}
                                />
                            </div>
                            {
                                projectSelector.manager.length > 0 &&
                                <AutocompleteControl
                                    title={"Менеджер проекта"}
                                    control={control}
                                    errors={errors}
                                    name={"manager"}
                                    optionName={"email"}
                                    defaultValue={projectSelector?.manager}
                                    changeHandler={changeHandler}
                                    getOptionLabel={(option) => option}
                                    isOptionEqualToValue={(option, value) => option === value}
                                    options={options}
                                    loading={loadingAutocomplete}
                                    open={open}
                                    onOpen={() => {
                                        setOpen(true);
                                    }}
                                    onClose={() => {
                                        setOpen(false);
                                    }}
                                />
                            }
                            {
                                projectSelector.manager.length == 0 &&
                                <AutocompleteControl
                                    title={"Менеджер проекта"}
                                    control={control}
                                    errors={errors}
                                    name={"manager"}
                                    optionName={"email"}
                                    changeHandler={changeHandler}
                                    getOptionLabel={(option) => option}
                                    isOptionEqualToValue={(option, value) => option === value}
                                    options={options}
                                    loading={loadingAutocomplete}
                                    open={open}
                                    onOpen={() => {
                                        setOpen(true);
                                    }}
                                    onClose={() => {
                                        setOpen(false);
                                    }}
                                />
                            }
                        </div>
                        <div className={styles["item-element__column"]}>
                            <div className={styles.controlContainer}>
                                <span className={styles.controlLabel}>Описание *</span>
                                <textarea
                                    className={styles.controlTextarea}
                                    rows={11}
                                    required={true}
                                    defaultValue={projectSelector.description}
                                    onChange={(e) => {
                                        changeHandler("description", (e?.target?.value) ? e.target.value : e);
                                    }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                { /* Секция компонента карты */}
                <div className={styles["wrapper-section__item__map"]}>
                    { /* Элементы управления */}
                    <div className={styles["wrapper-section__item__map-element"]}>
                        <div className={styles["grid-item__left"]}>
                            <span className='span__text__black-h4'>Объекты проекта на карте</span>
                        </div>
                        <div className={styles["grid-item__right"]}>
                            <ButtonWhiteComponent clickHandler={handleCreateObject} title="Добавить объект" />
                        </div>
                    </div>

                    { /* Компонент карты */}
                    <div className={styles["wrapper-section__item-element__map"]}>
                        <MapObject
                            objects={projectSelector.objects}
                            selectObject={selectIndex}
                            setIndex={setIndex}
                        />
                    </div>
                </div>

                { /* Секция карточек объектов проекта */}
                <div className={styles["wrapper-section__item__map"]}>
                    { /* Объекты */}
                    <div ref={objectsContainerRef} className={styles.objectsListSlide} onScroll={onContainerScroll}>
                        <div ref={objectsContentRef} className={styles.contentContainer}>
                            {projectSelector.objects.map((it, index) => {
                                return (
                                    <ObjectCard
                                        key={it.id}
                                        object={it}
                                        logo={projectSelector.logo[0]}
                                        select={(index == selectIndex) ? true : false}
                                        clickHandler={() => {
                                            setIndex(index);
                                        }}
                                        deleteHandler={async () => {
                                            await db.objects.delete(it.id);
                                            await dispatch(projectAction.deleteObjectInfo(it));
                                        }}
                                        editHandler={async () => {
                                            window.scrollTo(0, 0);
                                            navigate(
                                                (BuilderAdminRoute.builder_admin + '/' + BuilderAdminRoute.project_edit_object),
                                                {
                                                    state: {
                                                        object: {
                                                            ...it
                                                        },
                                                        project: {
                                                            title: projectSelector.title,
                                                            description: projectSelector.description,
                                                            logo: projectSelector.logo
                                                        }
                                                    }
                                                }
                                            );
                                        }}
                                    />
                                )
                            })}
                        </div>
                    </div>

                    <Space h={8} />

                    { /* Горизонтальный скроллбар */}
                    <div className={styles.scrollbarContainer}>
                        <HorizontalScrollbar className={styles.scroll} scrollProps={scrollProps} setContainerScroll={setContainerScroll} />
                    </div>
                </div>

                <div className={styles["wrapper-section__item__map"]}>
                    <div className={styles["wrapper-section__item__map-element"]}>
                        <div className={styles["grid-item__left"]}></div>
                        <div className={styles["grid-item__right"]}>
                            <ButtonGreenComponent
                                type="submit"
                                title="Создать проект"
                            />
                        </div>
                    </div>
                </div>
            </form>
            <Space h='4em' />
        </>
    )
}

export default React.memo(CreateProjectPage);