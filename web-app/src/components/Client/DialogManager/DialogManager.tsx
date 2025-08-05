import React, { FC, memo, useEffect, useRef } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import styles from "./DialogManager.module.css";
import socket, { SocketConnection } from "src/socket";
import { useAppDispatch, useAppSelector } from "src/hooks/redux.hook";
import messageQueueAction from "src/store/actions/MessageQueueAction";
import { IManager } from "src/models/Project/IProjectResponseModel";
import { getPublicAddress } from "src/utils/file";
import { useNavigate } from "react-router-dom";
import MainRoute from "src/constants/addresses/routes/main.route";

export interface IDialogManagerProps {
  setView: React.Dispatch<React.SetStateAction<boolean>>;
  data: IManager;
}

const DialogManager: FC<IDialogManagerProps> = ({
  setView,
  data /*, onCreateChat*/,
}) => {
  const authSelector = useAppSelector((s) => s.authReducer);
  const dispatch = useAppDispatch();
  const [open, setOpen] = React.useState(true);
  const [form, setForm] = React.useState({
    text: "",
  });
  const navigate = useNavigate();
  const [disable, setDisable] = React.useState(true);
  const msgRef = useRef<HTMLTextAreaElement | null>(null);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setView(false);
  };

  const handleCreateChat = () => {
    socket.once("error", ({ message }) => {
      dispatch(messageQueueAction.addMessage(null, "error", message));
    });

    socket.emit("create_chat", {
      text: form.text,
      nickname: data.nickname,
    });

    socket.once("create_chat_result", (data) => {
      handleClose();
      window.scrollTo(0, 0);
      navigate(MainRoute.messenger, {
        state: {
          rooms_uuid: data.rooms_uuid,
        },
      });
    });
  };

  const onChange = (data: any) => {
    setForm({
      ...form,
      [data.target.name]: data.target.value,
    });
  };

  const handleClickPhrase = (value) => {
    setForm({
      ...form,
      text: phrases[value],
    });

    if (msgRef && msgRef.current) {
      // @ts-ignore
      msgRef.current.value = phrases[value];
    }
  };

  useEffect(() => {
    if (socket.connected) {
      socket.once("error", ({ message }) => {
        dispatch(messageQueueAction.addMessage(null, "error", message));
      });
      socket.emit("set_authorization_data", {
        access_token: authSelector.access_token,
      });

      socket.once("authorization_success", () => {
        setDisable(false);
      });
    }else {
        SocketConnection();
    }
  }, [socket, socket.connected]);

  return (
    <>
      <div>
        <Dialog open={true} onClose={handleClose} fullWidth maxWidth={"sm"}>
          <DialogTitle>Отправить сообщение</DialogTitle>
          <DialogContent>
            <div className={styles.container}>
              <div className={styles.managerContainer}>
                <img
                  src={getPublicAddress(data.avatar)}
                  className={styles.avatar}
                />
                <span>
                  {data.surname} {data.name}
                </span>
                <span>{data.nickname}</span>
              </div>
              <div className={styles.controlContainer}>
                <span className={styles.controlLabel}>Сообщение *</span>
                <textarea
                  ref={msgRef}
                  className={styles.controlTextarea}
                  rows={11}
                  required={true}
                  id="text"
                  name="text"
                  onChange={onChange}
                />
              </div>
              <div className={styles.minPhrases}>
                <button
                  className={styles.btnPhrase}
                  onClick={() => handleClickPhrase("Свяжитесь со мной")}
                >
                  Свяжитесь со мной
                </button>
                <button
                  className={styles.btnPhrase}
                  onClick={() => handleClickPhrase("Хочу посмотреть")}
                >
                  Хочу посмотреть
                </button>
              </div>
            </div>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Отмена</Button>
            <Button onClick={handleCreateChat} disabled={disable}>
              Отправить
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    </>
  );
};

const phrases = {
  "Свяжитесь со мной": "Здравствуйте. Пожалуйста, свяжитесь со мной",
  "Хочу посмотреть":
    "Здравствуйте. Подскажите, пожалуйста, когда можно посмотреть квартиру?",
};

export default memo(DialogManager);
