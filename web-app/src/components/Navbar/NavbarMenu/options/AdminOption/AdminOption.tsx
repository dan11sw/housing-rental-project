/* Библиотеки */
import { FC, useCallback, memo } from "react";

/* Компоненты */
import DrawerOption from "../../components/DrawerOption";

/* Ресурсы */
import ApartmentIcon from "@mui/icons-material/Apartment";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import { useNavigate } from "react-router-dom";
import BuilderAdminRoute, {
  BuilderAdminRouteDefault,
} from "src/constants/addresses/routes/builder.admin.route";
import { IMenuOptionModel } from "src/models/Navbar/IMenuOptionModel";
import CreateIcon from "@mui/icons-material/Create";
import { AdminRouteDefault } from "src/constants/addresses/routes/admin.route";

interface IAdminOptionProps {
  setDrawerOpen?: undefined | ((isOpen: boolean) => void);
}

const AdminOption: FC<IAdminOptionProps> = (props: IAdminOptionProps) => {
  const navigate = useNavigate();
  const setDrawerOpen = props.setDrawerOpen ?? (() => {});

  const toNavigate = useCallback((url) => {
    setDrawerOpen(false);
    navigate(url);
  }, []);

  return (
    <DrawerOption
      title="Администратор"
      type={"select"}
      Icon={SupervisorAccountIcon}
      clickHandler={() => {}}
      items={options.map((value) => (
        <DrawerOption
          title={value.title}
          type={value.type}
          Icon={value.Icon}
          clickHandler={() => toNavigate(value.url)}
          pl={8}
        />
      ))}
    />
  );
};

/**
 * Данные элементов меню
 */
const options: Array<IMenuOptionModel> = [
  {
    type: "button",
    title: "Информация о компании",
    Icon: ApartmentIcon,
    url: `${BuilderAdminRouteDefault}/${BuilderAdminRoute.company}`,
  },
  {
    type: "button",
    title: "Проекты",
    Icon: HomeWorkIcon,
    url: `${BuilderAdminRouteDefault}/${BuilderAdminRoute.project_list}`,
  },
  {
    type: "button",
    title: "Создание застройщика",
    Icon: CreateIcon,
    url: `${AdminRouteDefault}`,
  },
];

export default memo(AdminOption);
