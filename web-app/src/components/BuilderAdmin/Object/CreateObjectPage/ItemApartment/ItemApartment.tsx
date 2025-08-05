import { FC, memo, useState } from "react";
import styles from "./ItemApartment.module.scss";
import { IApartmentModel } from "src/models/Object/IObjectModel";
import InfoSection from "./InfoSection";
import BuilderSection from "./BuilderSection";
import { ICompanyData } from "src/models/Project/IProjectResponseModel";
import GallerySection from "./GallerySection";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { IconButton } from "@mui/material";
import EditApartment from "../EditApartment";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { useNavigate } from "react-router-dom";
import UserRoute from "src/constants/addresses/routes/user.route";

export interface IItemApartmentProps {
  apartment: IApartmentModel;
  company: ICompanyData;
  editApartment: (number, IApartmentModel) => void;
  deleteApartment: (string?, number?) => void;
  readonly: boolean;
  navigateToApartment: () => void;
}

/**
 * Элемент списка квартир
 * @param param0 Параметры функционального компоненте
 * @returns {FC<IItemApartmentProps>} Функциональный компонент
 */
const ItemApartment: FC<IItemApartmentProps> = ({
  apartment,
  company,
  navigateToApartment,
  editApartment,
  deleteApartment,
  readonly,
}) => {
  const navigate = useNavigate();
  const [edit, setEdit] = useState(false);
  const editApartmentWrapper = (localApartment: IApartmentModel) => {
    editApartment(apartment.id, localApartment);
  };

  const onBuilderNavigate = (uuid) => {
    window.scrollTo(0, 0);
    navigate(`${UserRoute.BuilderInfo}/${uuid}`);
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.controlsWrapper}>
          <div className={styles.controls}>
            {!readonly && (
              <>
                <IconButton
                  onClick={() => {
                    setEdit(true);
                  }}
                >
                  <EditIcon />
                </IconButton>
                <IconButton
                  onClick={() => {
                    deleteApartment(apartment.uuid, apartment.id);
                  }}
                >
                  <DeleteIcon />
                </IconButton>
              </>
            )}
            {readonly && (
              <IconButton onClick={navigateToApartment}>
                <VisibilityIcon />
              </IconButton>
            )}
          </div>
        </div>
        <div className={styles.content}>
          <GallerySection
            image={
              apartment.images.length > 0 ? apartment.images[0].data_url : ""
            }
            images={apartment.images}
          />
          <InfoSection data={apartment} />
          <BuilderSection
            data={company}
            onBuilderNavigate={() => onBuilderNavigate(company.uuid)}
          />
        </div>
      </div>
      {edit && (
        <EditApartment
          apartment={apartment}
          editApartment={editApartmentWrapper}
          setEdit={setEdit}
        />
      )}
    </>
  );
};

export default memo(ItemApartment);
