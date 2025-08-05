import { FC, useState, useEffect, memo, useRef } from "react";
import styles from "./Chat.module.scss";
import { ICurrentChatModel } from "src/models/Messenger/ICurrentChatModel";
import base1 from "src/resources/images/base1.jpg";
import ChatMessage from "../ChatMessage";
import socket from "src/socket";
import ChatInput from "../ChatInput";
import { getPublicAddress } from "src/utils/file";
import useMediaQuery from "@mui/material/useMediaQuery";
import { IconButton } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export interface IChatProps {
  chat: ICurrentChatModel | null;
  onChatPrevious: () => void;
}

const Chat: FC<IChatProps> = ({ chat, onChatPrevious }) => {
  const matches = useMediaQuery(
    "screen and (min-width: 320px) and (max-width: 1280px)"
  );
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  const handleSendMessage = (msg: string) => {
    if (chat) {
      socket.emit("send_message", {
        text: msg,
        rooms_uuid: chat.rooms_uuid,
      });

      if (inputRef.current !== null) {
        inputRef.current.value = "";
      }
    }
  };

  useEffect(() => {
    if (messagesRef.current !== null) {
      messagesRef.current.scroll({
        top: messagesRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chat]);

  return (
    <>
      <div className={styles.container}>
        {!chat && (
          <div className={styles.empty_text}>
            <h3>Выберите пользователя чтобы начать общение</h3>
          </div>
        )}
        {chat && (
          <div>
            <div className={styles.header}>
              {matches && (
                <div className={styles.previous}>
                  <IconButton onClick={onChatPrevious}>
                    <ArrowBackIcon />
                  </IconButton>
                </div>
              )}
              <img
                src={getPublicAddress(chat.user.u_users_data[0].data.avatar)}
                className={styles.icon}
              />
              <span>{chat.user.u_users_data[0].data.nickname}</span>
            </div>
            <div className={styles.messages} ref={messagesRef}>
              {chat.messages.map((item) => (
                <ChatMessage message={item} />
              ))}
            </div>
            <div className={styles.controls}>
              <ChatInput handleSendMessage={handleSendMessage} />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default memo(Chat);
