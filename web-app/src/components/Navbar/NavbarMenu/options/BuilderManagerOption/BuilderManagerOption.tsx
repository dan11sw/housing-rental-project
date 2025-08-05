/* Библиотеки */
import { FC, memo, useCallback } from "react";

/* Компоненты */
import DrawerOption from "../../components/DrawerOption";

/* Ресурсы */
import ApartmentIcon from "@mui/icons-material/Apartment";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import AddModeratorIcon from "@mui/icons-material/AddModerator";
import { useNavigate } from "react-router-dom";
import BuilderAdminRoute, {
  BuilderAdminRouteDefault,
} from "src/constants/addresses/routes/builder.admin.route";
import { IMenuOptionModel } from "src/models/Navbar/IMenuOptionModel";

interface IBuilderManagerOptionProps {
  setDrawerOpen?: undefined | ((isOpen: boolean)=>void)
}

const BuilderManagerOption: FC<IBuilderManagerOptionProps> = (props: IBuilderManagerOptionProps) => {
  const navigate = useNavigate();
  const setDrawerOpen = props.setDrawerOpen ?? (()=>{});

  const toNavigate = useCallback((url) => {
    setDrawerOpen(false);
    navigate(url);
  }, []);
  
  return (
    <DrawerOption
      title="Застройщик-менеджер"
      type={"select"}
      Icon={AddModeratorIcon}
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
];

export default memo(BuilderManagerOption);
