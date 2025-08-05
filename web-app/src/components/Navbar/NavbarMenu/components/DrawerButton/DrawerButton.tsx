import { FC, useEffect } from "react";
import { Drawer } from "@mui/material";
import {
  WrapperMenu,
  MenuButton2,
  NavbarUserInfoFrame,
  IconButtonBox,
  Avatar,
  UserInfoBox,
  TextName,
} from "./DrawerButton.styled";
import styles from "./DrawerButton.module.css";
import { useAppDispatch, useAppSelector } from "src/hooks/redux.hook";
import React from "react";
import { SimpleSvgIcons } from "src/components/icons/SimpleSvgIcons";
import HeartIc = SimpleSvgIcons.HeartIc;
import RingingBellIc = SimpleSvgIcons.RingingBellIc;
import { toast } from "react-toastify";
import { ProfileMockData } from "src/containers/Client/ProfileRouting/ProfilePage/mock-data";
import { useMedia } from "src/hooks/useMedia";
import { Link } from "react-router-dom";
import { RootRoutes } from "src/constants/addresses/routes/main.route";
import { getPublicAddress } from "src/utils/file";
import { TokenUtil } from "src/utils/token";
import { UuidUtil } from "src/utils/uuid";
import store from "src/store/store";
import userAction from "src/store/actions/UserAction";

interface IDrawerButtonProps {
  children: JSX.Element;
  clickHandler: (
    open: boolean
  ) => (event?: React.KeyboardEvent | React.MouseEvent) => void;
  state: boolean;
}

/**
 * Функциональный компонент отображения меню
 * @param {IDrawerButtonProps} props Параметры функционального компоненты
 * @returns {JSX.Element} Функциональный компонент
 */
const DrawerButton: FC<IDrawerButtonProps> = ({
  clickHandler,
  state,
  children,
}) => {
  const userSelector = useAppSelector((selector) => selector.userReducer);
  const isAuthenticated = useAppSelector(
    (s) => s.authReducer.isAuthenticated
  ) as boolean;
  const dispatch = useAppDispatch();

  const lowWidth = useMedia("(max-width: 600px)");
  const onNotifications = () => {
    toast("Notifications");
  };

  return (
    <WrapperMenu>
      {!isAuthenticated && (
        <MenuButton2 onClick={(ev) => clickHandler(true)(ev)}>
          Войти
        </MenuButton2>
      )}
      {isAuthenticated && !lowWidth && (
        <NavbarUserInfoFrame>
          <Link to={RootRoutes.profile.userId.favorites.fullPath()}>
            <IconButtonBox>
              <HeartIc mainColor="black" size={24} />
            </IconButtonBox>
          </Link>
          <IconButtonBox onClick={onNotifications}>
            <RingingBellIc mainColor="black" size={24} />
          </IconButtonBox>
          <UserInfoBox onClick={(ev) => clickHandler(true)(ev)}>
            <Avatar
              src={getPublicAddress(userSelector.user?.avatar)}
              alt={"Аватар пользователя"}
            />
            <TextName>{store.getState().userReducer.user?.nickname}</TextName>
          </UserInfoBox>
        </NavbarUserInfoFrame>
      )}
      {isAuthenticated && lowWidth && (
        <MenuButton2 onClick={(ev) => clickHandler(true)(ev)}>Меню</MenuButton2>
      )}
      <Drawer
        anchor="right"
        open={state}
        onClose={(
          ev: React.KeyboardEvent | React.MouseEvent,
          reason: "backdropClick" | "escapeKeyDown"
        ) => {
          clickHandler(false)(ev);
        }}
      >
        {children}
      </Drawer>
    </WrapperMenu>
  );
};

export default DrawerButton;
