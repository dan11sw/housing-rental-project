/* Библиотеки */
import { memo, useEffect, useState } from "react";
import ClientOption from "../NavbarMenu/options/ClientOption";
import { UserRoleValue } from "src/constants/values/user.role.value";
import { IUserSlice } from "src/store/reducers/UserSlice";
import AdminOption from "../NavbarMenu/options/AdminOption";
import ManagerOption from "../NavbarMenu/options/ManagerOption";
import BuilderManagerOption from "../NavbarMenu/options/BuilderManagerOption";
import BuilderAdminOption from "../NavbarMenu/options/BuilderAdminOption";
import { useAppDispatch, useAppSelector } from "src/hooks/redux.hook";
import userAction from "src/store/actions/UserAction";

export interface IExecuteRenderOptionProps {
  setDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

/**
 * Компонент для отрисовки опций бургера
 * @param param0 Параметры компонента
 * @returns
 */
const ExecuteRenderOption: React.FC<IExecuteRenderOptionProps> = ({
  setDrawerOpen,
}) => {
  const authSelector = useAppSelector((s) => s.authReducer);
  const userSelector = useAppSelector((s) => s.userReducer);
  const dispatch = useAppDispatch();

  const [options, setOptions] = useState<Array<JSX.Element | undefined>>([]);
  const values = {
    [UserRoleValue.admin]: <AdminOption setDrawerOpen={setDrawerOpen} />,
    [UserRoleValue.builder_admin]: (
      <BuilderAdminOption setDrawerOpen={setDrawerOpen} />
    ),
    [UserRoleValue.builder_manager]: (
      <BuilderManagerOption setDrawerOpen={setDrawerOpen} />
    ),
    [UserRoleValue.manager]: <ManagerOption setDrawerOpen={setDrawerOpen} />,
  };

  useEffect(() => {
    if (authSelector.isAuthenticated) {
      dispatch(userAction.getUserRoles());
    }
  }, []);

  useEffect(() => {
    const roles: Array<JSX.Element> = [];
    userSelector.roles?.forEach((roleName) => roles.push(values[roleName]));
    setOptions(roles);
  }, [userSelector.roles]);

  return (
    <>
      {options}
      <ClientOption setDrawerOpen={setDrawerOpen} />
    </>
  );
};

export default memo(ExecuteRenderOption);
