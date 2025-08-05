import React, { FC, useEffect, useCallback, useState } from "react";
import styles from "./MessengerPage.module.css";
import socket, { SocketConnection } from "src/socket";
import { useAppDispatch, useAppSelector } from "src/hooks/redux.hook";
import base1 from "src/resources/images/base1.jpg";
import { IChatModel, IChats } from "src/models/Messenger/IChatModel";
import ChatList from "src/components/MessengerPage/ChatList";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import CircularProgress from "@mui/material/CircularProgress";
import { Button } from "@mui/material";
import SearchUser from "src/components/MessengerPage/SearchUser";
import messageQueueAction from "src/store/actions/MessageQueueAction";
import Chat from "src/components/MessengerPage/Chat";
import {
  ICurrentChatModel,
  IMessage,
} from "src/models/Messenger/ICurrentChatModel";
import useBeforeUnload from "src/hooks/useBeforeUnload";
import { getPublicAddress } from "src/utils/file";
import { useLocation } from "react-router-dom";
import useMediaQuery from "@mui/material/useMediaQuery";

const MessengerPage: FC<any> = () => {
  const matches = useMediaQuery(
    "screen and (min-width: 320px) and (max-width: 1280px)"
  );
  const authSelector = useAppSelector((selector) => selector.authReducer);
  const dispatch = useAppDispatch();
  const { state } = useLocation();
  const [chats, setChats] = useState<IChats>({
    chats: [],
  });
  const [chat, setChat] = useState<ICurrentChatModel | null>(null);

  useEffect(() => {
    if (socket.disconnected) {
      SocketConnection();
    }
  }, [socket, socket.connected]);

  useEffect(() => {
    socket.on("get_chats_result", (data: IChats) => {
      setChats(data);
    });

    socket.emit("set_authorization_data", {
      access_token: authSelector.access_token,
    });

    socket.on("authorization_success", () => {
      socket.emit("get_chats");
    });

    socket.on("get_messages_result", (data) => {
      setChat(data);
    });

    socket.on("new_chat", () => {
      socket.emit("get_chats");
    });
  }, []);

  useEffect(() => {
    socket.removeListener("new_message");
    socket.on("new_message", (data) => {
      if (chat && chat.rooms_uuid === data.rooms_uuid) {
        const message = {
          ...data,
          updated_at: data.created_at,
          rooms_id: 0,
        } as IMessage;

        setChat({
          ...chat,
          messages: chat.messages.concat(message),
        } as ICurrentChatModel);
      }

      if (chats.chats.length > 0) {
        const cloneChats = JSON.parse(JSON.stringify(chats));
        const index = cloneChats.chats.findIndex((item) => {
          return item.room.uuid == data.rooms_uuid;
        });

        if (index >= 0) {
          cloneChats.chats[index].room.messages[0] = data;
          setChats(cloneChats);
        }
      }
    });
  }, [chats, chat]);

  const onRoomConnection = (rooms_uuid: string) => {
    socket.emit("get_messages", { rooms_uuid });
  };

  const onCreateChat = () => {
    socket.on("create_chat_result", () => {
      socket.emit("get_chats");
    });
  };

  const [view, setView] = React.useState<boolean>(false);

  useBeforeUnload(() => {
    socket.emit("room_disconnection_all");
    socket.removeAllListeners();
    socket.disconnect();
  });

  useEffect(() => {
    if (state && state.rooms_uuid) {
      socket.emit("room_connection", {
        rooms_uuid: state.rooms_uuid,
      });

      socket.once("room_connection_success", (data) => {
        onRoomConnection(state.rooms_uuid);
      });
    }
  }, [state]);

  const onChatPrevious = () => {
    setChat(null);
  };

  return (
    <>
      <div className={styles.container}>
        <div className={styles.explore} style={{ display: ((matches && !chat) || (!matches))? "flex" : "none"}}>
          <ChatList
            chats={chats.chats.map((item) => {
              return {
                room_uuid: item.room.uuid,
                image: getPublicAddress(
                  item.u_user.u_users_data[0].data.avatar
                ),
                nickname: item.u_user.u_users_data[0].data.nickname,
                last_message: item.room?.messages[0].text,
                updated_at: item.room.messages[0].updated_at,
              } as unknown as IChatModel;
            })}
            onRoomConnection={onRoomConnection}
          />
          <div className={styles.search}>
            <Button
              onClick={() => {
                setView(true);
              }}
            >
              Отправить сообщение
            </Button>
          </div>
        </div>
        {!matches && (
          <div className={styles.chat}>
            <Chat chat={chat} onChatPrevious={onChatPrevious} />
          </div>
        )}
        {matches && chat && (
          <div className={styles.chat}>
            <Chat chat={chat} onChatPrevious={onChatPrevious} />
          </div>
        )}
      </div>
      {view && <SearchUser setView={setView} onCreateChat={onCreateChat} />}
    </>
  );
};

export default React.memo(MessengerPage);
