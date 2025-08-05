import { Route, Routes } from "react-router-dom";
import ProfilePage from "./ProfilePage/ProfilePage";
import { ReactUtils } from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import { RootRoutes } from "src/constants/addresses/routes/main.route";
import { useAppDispatch } from "src/hooks/redux.hook";
import { useEffect } from "react";

const ProfileRouting = () => {
  const dispatch = useAppDispatch();
  useEffect(() => {
    /*dispatch(userSlice.actions.getUserId());
    dispatch(userAction.getUserInfo());*/
  }, []);

  return (
    <Routes>
      <Route path="" element={<ProfilePage />} />
      <Route
        path={RootRoutes.profile.userId.path + "/*"}
        element={<ProfilePage />}
      />
    </Routes>
  );
};
export default ReactMemoTyped(ProfileRouting);
