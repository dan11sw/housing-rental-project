import { FC, memo, useState } from "react";
import styles from "./ListApartment.module.scss";
import AddApartment from "../AddApartment";
import { IApartmentModel } from "src/models/Object/IObjectModel";
import ItemApartment from "../ItemApartment/ItemApartment";
import { ICompanyData } from "src/models/Project/IProjectResponseModel";
import { useNavigate } from "react-router-dom";

export interface IListApartmentProps {
  apartments: IApartmentModel[];
  company: ICompanyData;
  readonly?: boolean;
  addApartment: (IApartmentModel) => void;
  editApartment: (number, IApartmentModel) => void;
  deleteApartment: (string?, number?) => void;
}

/**
 * Список квартир
 * @param param0 Параметры
 * @returns {FC<IListApartmentProps>} Функциональный компонент
 */
const ListApartment: FC<IListApartmentProps> = ({
  apartments,
  company,
  addApartment,
  editApartment,
  deleteApartment,
  readonly = false
}) => {
  const navigate = useNavigate();

  const navigateToApartment = (uuid) => {
    window.scrollTo(0, 0);
    navigate(`/apartment/info/${uuid}`);
  };

  return (
    <>
      <div className={styles.container}>
        {apartments.map((item) => (
          <ItemApartment
            key={item.id}
            apartment={item}
            company={company}
            readonly={readonly}
            navigateToApartment={() => {
              navigateToApartment(item.uuid);
            }}
            editApartment={editApartment}
            deleteApartment={deleteApartment}
          />
        ))}

        {
          !readonly && <AddApartment addApartment={addApartment} />
        }
      </div>
    </>
  );
};

export default memo(ListApartment);
