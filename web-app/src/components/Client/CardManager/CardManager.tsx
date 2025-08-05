import { FC, memo, useState } from "react";
import styles from "./CardManager.module.scss";
import { getPublicAddress } from "src/utils/file";
import { IManager } from "src/models/Project/IProjectResponseModel";
import DialogManager from "../DialogManager";
import { useAppDispatch, useAppSelector } from "src/hooks/redux.hook";
import messageQueueAction from "src/store/actions/MessageQueueAction";

export interface ICardManagerProps {
  data: IManager;
}

/**
 * Карточка с информацией о менеджере для связи
 * @param param0 Параметры компонента
 * @returns
 */
const CardManager: FC<ICardManagerProps> = ({ data }) => {
  const authSelector = useAppSelector((s) => s.authReducer);
  const dispatch = useAppDispatch();
  const [view, setView] = useState<boolean>(false);

  const handleClick = () => {
    if(authSelector.access_token){
      setView(!view);
    } else {
      dispatch(messageQueueAction.addMessage(null, "error", "Необходимо авторизоваться"));
    }
  };

  return (
    <>
      <div className={styles.cardManager}>
        <div className={styles.cardElement}>
          <span>Менеджер проекта</span>
        </div>
        <div className={styles.cardElement}>
          <img
            src={getPublicAddress(data.avatar)}
            className={styles.imageManager}
            loading="lazy"
          />
          <h3>{data.nickname}</h3>
          <h3>{data.email}</h3>
        </div>
        <div className={styles.cardElement}>
          <h3>{`${data.surname} ${data.name}`}</h3>
        </div>
        <div className={styles.phone} onClick={handleClick}>
          <span>Связаться</span>
        </div>
      </div>
      {view && <DialogManager setView={setView} data={data} />}
    </>
  );
};

export default memo(CardManager);
