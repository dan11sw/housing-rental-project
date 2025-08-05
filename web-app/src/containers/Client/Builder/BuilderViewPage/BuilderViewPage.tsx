/* Библиотеки */
import React, { FC, useState, useEffect } from "react";
import { useFormState, Controller, useForm } from "react-hook-form";

/* Контекст */
import userAction from "src/store/actions/UserAction";

/* Компоненты */
import TextFieldControl from "src/components/UI/TextField/TextFieldControl";
import AutocompleteControl from "src/components/UI/Autocomplete/AutocompleteControl";
import Space from "src/components/Space";

/* Хуки */
import { useAppSelector } from "src/hooks/redux.hook";
import { useAppDispatch } from "src/hooks/redux.hook";
import useHttp from "src/hooks/http.hook";

/* Утилиты */
import { getPublicAddress } from "src/utils/file";

/* Стили */
import styles from "./BuilderViewPage.module.scss";
import ButtonWhiteComponent from "src/components/UI/Button/ButtonWhiteComponent";
import { useNavigate, useParams } from "react-router-dom";
import { navigateTo } from "src/utils/navigator";
import projectAction from "src/store/actions/User/ProjectAction";

/**
 * Функциональный компонент просмотра информации о застройщике
 * @returns
 */
const BuilderViewPage: FC<any> = () => {
  const { uuid } = useParams();
  const companySelector = useAppSelector((state) => state.userCompanyReducer);
  const dispatch = useAppDispatch();
  const { request } = useHttp();
  const navigate = useNavigate();

  useEffect(() => {
    if (uuid) {
      dispatch(projectAction.getCompany(uuid));
    }
  }, [uuid]);

  const [btnDisabled, setBtnDisabled] = useState(true);

  const changeHandler = (key, value) => {
    setBtnDisabled(false);
    dispatch(userAction.setItemCompanyInfo(key, value));
  };

  const { handleSubmit, control } = useForm();

  const { errors } = useFormState({
    control,
  });

  // Настройки компонента Autocomplete
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState([]);
  const loadingAutocomplete = open && options.length === 0;

  useEffect(() => {
    if (!open) {
      setOptions([]);
    }
  }, [open]);

  return (
    <>
      <div>
        <div className={styles["flex-container"]}>
          <div className={styles["flex-item"]}>
            <span className={styles["span-text"]}>
              Информация о застройщике
            </span>
          </div>
          <div className={styles["flex-item"]}>
            <img
              className={styles.img}
              src={getPublicAddress(companySelector.data?.logo)}
              loading="lazy"
            />
            <div className={styles.controlContainer}>
              <span className={styles.controlLabel}>Описание</span>
              <span className={styles.controlText}>{companySelector.data?.description}</span>
            </div>
          </div>
          <div className={styles["flex-item"]}>
            <div className={styles.controlContainer}>
              <span className={styles.controlLabel}>Название</span>
              <input
                className={styles.controlInput}
                defaultValue={companySelector.data?.title}
                readOnly
              />
            </div>
            <div className={styles.controlContainer}>
              <span className={styles.controlLabel}>Email</span>
              <input
                className={styles.controlInput}
                defaultValue={companySelector.data?.email_company}
                readOnly
              />
            </div>
            <div className={styles.controlContainer}>
              <span className={styles.controlLabel}>Номер телефона</span>
              <input
                className={styles.controlInput}
                defaultValue={companySelector.data?.phone}
                readOnly
              />
            </div>
            <div className={styles.controlContainer}>
              <span className={styles.controlLabel}>Ссылка на сайт</span>
              <input
                className={styles.controlInput}
                defaultValue={companySelector.data?.link}
                readOnly
              />
            </div>
          </div>
          <div className={styles["flex-item"]}>
            <div className={styles.controlContainer}>
              <span className={styles.controlLabel}>Email Администратора</span>
              <input
                className={styles.controlInput}
                defaultValue={companySelector.data?.email_admin}
                readOnly
              />
            </div>
          </div>
          <div className={styles["flex-item"]}>
            <ButtonWhiteComponent
              clickHandler={() => {
                navigateTo(() => {
                  navigate("/builder-search");
                });
              }}
              title={"Назад"}
            />
          </div>
        </div>
      </div>
      <Space h="4em" />
    </>
  );
};

export default React.memo(BuilderViewPage);
