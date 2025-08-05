/* Библиотеки */
import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useMediaQuery, Box } from "@mui/material";
import { useState, useEffect } from "react";

import List from "@mui/material/List";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import ChatIcon from "@mui/icons-material/Chat";

/* Контейнеры */
import SignInPage from "src/containers/Auth/SignInPage";
import SignUpPage from "src/containers/Auth/SignUpPage";
import ProfilePage from "src/components/archive/ProfilePage";

/* Компоненты */
import DrawerButton from "./components/DrawerButton";

/* Хуки */
import { useAppSelector, useAppDispatch } from "src/hooks/redux.hook";

/* Константы */
import UserPanelValue from "src/constants/values/user.panel.value";

/* Стили */
import RecoverPasswordPage from "src/containers/Auth/RecoverPasswordPage";
import MenuList from "../MenuList";
import DrawerOption from "./components/DrawerOption";
import { authLogout } from "src/store/actions/AuthAction";
import MainRoute, {
  RootRoutes,
} from "src/constants/addresses/routes/main.route";
import { ButtonsVisibility } from "../MenuList/MenuList";
import NavOption from "./options/NavOption/NavOption";
import { Utils } from "src/utils/utils";
import { TokenUtil } from "src/utils/token";
import store from "src/store/store";
import ExecuteRenderOption from "../ExecuteRenderOption/ExecuteRenderOption";

/**
 * Меню навигационной системы
 * @returns {JSX.Element} React-элемент для меню навигационной системы
 */
const NavbarMenu = () => {
  const authSelector = useAppSelector((s) => s.authReducer);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const [stateCurrentPage, setStateCurrentPage] = useState({
    value: "sign-in",
  });
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  // кнопки, видимые в навбаре
  const [visibleNavButtons, setVisibleNavButtons] = useState<ButtonsVisibility>(
    {}
  );

  const toggleDrawer =
    (open: boolean) => (event?: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event?.type === "keydown" &&
        (event["key"] === "Tab" || event["key"] === "Shift")
      ) {
        return;
      }

      setDrawerOpen(open);
    };

  // Выбор элемента меню для визуализации
  const currentPageSwitcher = React.useCallback((state: { value: string }) => {
    switch (state.value) {
      case UserPanelValue.sign_in: {
        return <SignInPage setStateCurrentPage={setStateCurrentPage} />;
      }
      case UserPanelValue.sign_up: {
        return <SignUpPage setStateCurrentPage={setStateCurrentPage} />;
      }
      case UserPanelValue.recover_password: {
        return (
          <RecoverPasswordPage setStateCurrentPage={setStateCurrentPage} />
        );
      }
      case UserPanelValue.profile: {
        return <ProfilePage />;
      }
    }
  }, []);

  let navOptions: React.ReactNode;
  {
    const navButtons = { ...visibleNavButtons };
    Object.keys(navButtons).forEach(
      (key) => (navButtons[key] = !navButtons[key])
    );
    navOptions = (
      <NavOption setDrawerOpen={setDrawerOpen} visibleButtons={navButtons} />
    );
  }

  const toProfile = React.useCallback(() => {
    navigate(
      `/profile/${
        TokenUtil.getObjectByToken(
          store.getState().authReducer.access_token as string
        )?.users_id
      }/main`
    );
    setDrawerOpen(false);
  }, []);

  const toMessenger = React.useCallback(() => {
    navigate(MainRoute.messenger);
    setDrawerOpen(false);
  }, []);

  const toLogout = () => {
    dispatch(authLogout(authSelector.access_token, authSelector.refresh_token));
    navigate(MainRoute.home_page);
    setDrawerOpen(false);
  };

  return (
    <>
      <MenuList setButtonsVisibility={setVisibleNavButtons} />
      <DrawerButton clickHandler={toggleDrawer} state={isDrawerOpen}>
        <Box sx={{ width: "29em" }} role="presentation">
          {!authSelector.isAuthenticated &&
            currentPageSwitcher(stateCurrentPage)}
          {authSelector.isAuthenticated && (
            <List
              sx={{ width: "100%", bgcolor: "background.paper" }}
              component="nav"
              aria-labelledby="nested-list-subheader"
            >
              {navOptions}
              <DrawerOption
                title="Профиль пользователя"
                type={"button"}
                Icon={PersonIcon}
                clickHandler={toProfile}
              />
              <DrawerOption
                title="Мессенджер"
                type={"button"}
                Icon={ChatIcon}
                clickHandler={toMessenger}
              />
              <ExecuteRenderOption setDrawerOpen={setDrawerOpen} />
              <DrawerOption
                title="Выход"
                type={"button"}
                Icon={LogoutIcon}
                clickHandler={toLogout}
              />
            </List>
          )}
        </Box>
      </DrawerButton>
    </>
  );
};

export default React.memo(NavbarMenu);
