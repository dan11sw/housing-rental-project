import { FC, memo, useEffect, useState } from "react";
import styles from "./ApartmentViewPage.module.scss";
import { useAppDispatch, useAppSelector } from "src/hooks/redux.hook";
import { useNavigate, useParams } from "react-router-dom";
import projectAction from "src/store/actions/User/ProjectAction";
import { ImageListType } from "react-images-uploading";
import ImageUpload from "src/components/UI/ImageUpload";
import TextField from "src/components/UI/TextField/TextField";
import CardManager from "src/components/Client/CardManager";

const ApartmentViewPage: FC<any> = () => {
  const apartmentSelector = useAppSelector(
    (selector) => selector.userApartmentReducer
  );
  const dispatch = useAppDispatch();
  const { uuid } = useParams();

  const [logo, setLogo] = useState<ImageListType>([]);

  useEffect(() => {
    if (uuid) {
      dispatch(projectAction.getApartment(uuid));
    }
  }, [uuid]);

  useEffect(() => {
    if (apartmentSelector.images) {
      setLogo(
        apartmentSelector.images.map((item) => {
          return {
            data_url: item.filepath,
          };
        })
      );
    }
  }, [apartmentSelector.images]);

  return (
    <>
      <div className={styles.container}>
        <div className={styles.item}>
          {apartmentSelector.manager && (
            <CardManager data={apartmentSelector.manager} />
          )}
        </div>
        <div className={styles["block__item-element__img"]}>
          <ImageUpload
            title={"Изображения квартиры"}
            subtitle={""}
            value={logo}
            onChange={() => {}}
            multiple={true}
            readonly={true}
            titleVisible={true}
          />
        </div>
        <div className={styles.item}>
          <div className={styles.controlContainer}>
            <span className={styles.controlLabel}>Название</span>
            <input
              className={styles.controlInput}
              defaultValue={apartmentSelector.title}
              readOnly
            />
          </div>
        </div>
        <div className={styles.item}>
          <div className={styles.controlContainer}>
            <span className={styles.controlLabel}>Описание</span>
            <textarea
              className={styles.controlTextarea}
              rows={6}
              readOnly
              defaultValue={apartmentSelector.description}
            />
          </div>
        </div>
        <div className={styles.item}>
          <div className={styles.controlContainer}>
            <span className={styles.controlLabel}>Цена (общая) ₽</span>
            <input
              className={styles.controlInput}
              defaultValue={apartmentSelector.price_all?.toString()}
              readOnly
            />
          </div>
        </div>
        <div className={styles.item}>
          <div className={styles.controlContainer}>
            <span className={styles.controlLabel}>Цена (за м^2) ₽</span>
            <input
              className={styles.controlInput}
              defaultValue={apartmentSelector.price_km?.toString()}
              readOnly
            />
          </div>
        </div>
        <div className={styles.item}>
          <div className={styles.controlContainer}>
            <span className={styles.controlLabel}>Адрес</span>
            <input
              className={styles.controlInput}
              defaultValue={apartmentSelector.address}
              readOnly
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(ApartmentViewPage);
