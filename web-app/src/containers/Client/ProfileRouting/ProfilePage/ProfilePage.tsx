import React, { useEffect } from "react";
import css from "./ProfilePage.module.scss";
import { ReactUtils } from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import { Navigate, Route, Routes, useMatch, useParams } from "react-router-dom";
import Space from "src/components/Space";
import MainSection from "./components/MainSection/MainSection";
import ProfileSection from "./components/ProfileSection/ProfileSection";
import NotificationsSection from "./components/NotificationsSection/NotificationsSection";
import NavCard from "./components/NavCard/NavCard";
import FavoritesSection from "./components/FavoritesSection/FavoritesSection";
import { RootRoutes } from "src/constants/addresses/routes/main.route";
import { TokenUtil } from "src/utils/token";
import store from "src/store/store";

const ProfilePage = () => {
  const subPage = useMatch(RootRoutes.profile.userId.descend(":subPage").path)
    ?.params.subPage;

  const userId = useParams().userId;

  if (!userId)
    return (
      <Navigate
        to={RootRoutes.profile.userIdWith("none").main.fullPath()}
        replace={true}
      />
    );

  return (
    <div className={css.page}>
      <Space h={64} />

      <div className={css.pageElement}>
        <div className={css.cards}>
          <NavCard
            userId={
              TokenUtil.getObjectByToken(
                store.getState().authReducer.access_token as string
              )?.users_id as string
            }
          />
          <Routes>
            <Route
              path={RootRoutes.profile.userId.main.path}
              element={<MainSection />}
            />
            <Route
              path={RootRoutes.profile.userId.profile.path}
              element={<ProfileSection />}
            />
            <Route
              path={RootRoutes.profile.userId.favorites.path}
              element={<FavoritesSection />}
            />
            <Route
              path={RootRoutes.profile.userId.messages.path}
              element={<div>Сообщения</div>}
            />
            <Route
              path={RootRoutes.profile.userId.notifications.path}
              element={<NotificationsSection />}
            />
            <Route
              path={RootRoutes.profile.userId.mortgage.path}
              element={<div>Доступные ипотеки</div>}
            />
            <Route
              path="*"
              element={
                <Navigate to={RootRoutes.profile.userId.main.fullPath()} />
              }
            />
          </Routes>
        </div>
      </div>

      <Space h={64} />
    </div>
  );
};

export default ReactMemoTyped(ProfilePage);
