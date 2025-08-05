/* Библиотеки */
import { FC, useCallback, memo } from "react";

/* Компоненты */
import DrawerOption from "../../components/DrawerOption";

/* Ресурсы */
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import SearchIcon from "@mui/icons-material/Search";
import FolderSharedIcon from "@mui/icons-material/FolderShared";
import { useNavigate } from "react-router-dom";
import { IMenuOptionModel } from "src/models/Navbar/IMenuOptionModel";
import MainRoute from "src/constants/addresses/routes/main.route";

interface IClientOptionProps {
  setDrawerOpen?: undefined | ((isOpen: boolean) => void);
}

const ClientOption: FC<IClientOptionProps> = (props: IClientOptionProps) => {
  const navigate = useNavigate();
  const setDrawerOpen = props.setDrawerOpen ?? (() => {});

  const toNavigate = useCallback((url) => {
    setDrawerOpen(false);
    navigate(url);
  }, []);

  return (
    <DrawerOption
      title="Клиент"
      type={"select"}
      Icon={FolderSharedIcon}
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
    title: "Поиск",
    Icon: SearchIcon,
    url: `${MainRoute.project_search}`,
  },
  {
    type: "button",
    title: "Проекты",
    Icon: HomeWorkIcon,
    url: "/project-search",
  },
];

export default memo(ClientOption);
