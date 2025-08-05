import { FC, useState, memo, useEffect } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import styles from "./EditApartment.module.scss";
import ImageUpload from "src/components/UI/ImageUpload";
import { IApartmentModel } from "src/models/Object/IObjectModel";
import { useAppDispatch } from "src/hooks/redux.hook";
import messageQueueAction from "src/store/actions/MessageQueueAction";

export interface IAddApartment {
  apartment: IApartmentModel;
  editApartment: (IApartmentModel) => void;
  setEdit: React.Dispatch<React.SetStateAction<boolean>>;
}

/**
 * Добавление квартиры в список
 * @param param0 Параметры функционального компонента
 * @returns {FC<IAddApartment>} Функциональный компонент
 */
const AddApartment: FC<IAddApartment> = ({ apartment, editApartment, setEdit }) => {
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(true);
  const [images, setImages] = useState<Array<{
    data_url: string;
    file?: File
  }>>(apartment.images);

  const [form, setForm] = useState({
    title: apartment.title,
    description: apartment.description,
    price_all: apartment.price_all.toString(),
    price_km: apartment.price_km.toString(),
    address: apartment.address,
  });

  const changeHandler = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEdit(false);
  };

  const handleAdd = () => {
    if (
      form.address.length === 0 ||
      form.description.length === 0 ||
      form.price_all.length === 0 ||
      form.price_km.length === 0 ||
      form.title.length === 0
    ) {
      dispatch(
        messageQueueAction.addMessage(
          null,
          "error",
          "Необходимо заполнить все поля формы"
        )
      );
      return;
    }

    if (images.length === 0) {
      dispatch(
        messageQueueAction.addMessage(
          null,
          "error",
          "Необходимо добавить изображения квартиры"
        )
      );

      return;
    }

    editApartment({
        id: Math.random(),
        address: form.address,
        title: form.title,
        price_all: Number(form.price_all),
        price_km: Number(form.price_km),
        description: form.description,
        images: images.map((item) => {
            return {
                data_url: item.data_url,
                file: item.file
            };
        })
    } as IApartmentModel);

    handleClose();
  };

  const onChangeImage = (imageList) => {
    setImages(imageList);
  };

  return (
    <div>
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth={"md"}>
        <DialogTitle>Изменение информации о квартире</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Для изменения информации о квартире необходимо ввести все данные
            представленные в форме.
          </DialogContentText>
          <div className={styles.content}>
            <TextField
              multiline={true}
              margin="dense"
              id="title"
              label="Название *"
              type="text"
              fullWidth
              variant="standard"
              defaultValue={form.title}
              onChange={(event) => {
                changeHandler("title", event.target.value);
              }}
            />
            <TextField
              multiline={true}
              margin="dense"
              id="address"
              label="Адрес *"
              type="text"
              fullWidth
              variant="standard"
              defaultValue={form.address}
              onChange={(event) => {
                changeHandler("address", event.target.value);
              }}
            />
            <TextField
              margin="dense"
              id="price_all"
              label="Общая цена за квартиру (₽) *"
              type="number"
              fullWidth
              variant="standard"
              defaultValue={form.price_all}
              onChange={(event) => {
                changeHandler("price_all", event.target.value);
              }}
            />
            <TextField
              margin="dense"
              id="price_km"
              label="Цена за квадратный метр (₽) *"
              type="number"
              fullWidth
              variant="standard"
              defaultValue={form.price_km}
              onChange={(event) => {
                changeHandler("price_km", event.target.value);
              }}
            />
            <TextField
              multiline={true}
              margin="dense"
              id="description"
              label="Описание *"
              type="text"
              fullWidth
              variant="standard"
              defaultValue={form.description}
              onChange={(event) => {
                changeHandler("description", event.target.value);
              }}
            />
            <div className={styles.images}>
              <ImageUpload
                title={"Изображение *"}
                value={images}
                onChange={onChangeImage}
                multiple={true}
                subtitle={""}
                readonly={false}
                titleVisible={true}
              />
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Отмена</Button>
          <Button onClick={handleAdd}>Изменить</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default memo(AddApartment);
