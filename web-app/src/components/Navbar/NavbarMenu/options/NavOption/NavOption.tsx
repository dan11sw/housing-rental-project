/* Библиотеки */
import { FC, useCallback, memo } from "react";

/* Компоненты */
import DrawerOption from "../../components/DrawerOption";

/* Ресурсы */
import ApartmentIcon from "@mui/icons-material/Apartment";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import ContactSupportIcon from "@mui/icons-material/ContactSupport";
import { useNavigate } from "react-router-dom";
import { IMenuOptionModel } from "src/models/Navbar/IMenuOptionModel";
import { empty } from "src/types/empty";
import { Utils } from "src/utils/utils";
import Keys = Utils.Keys;
import { ButtonsVisibility } from "../../../MenuList/MenuList";

/* Константы */
import MainRoute from "src/constants/addresses/routes/main.route";

interface NavOptionProps {
  setDrawerOpen?: undefined | ((isOpen: boolean) => void);
  visibleButtons?: Partial<
    Record<"main" | "builders" | "contactUs" | "search", boolean | empty>
  >;
}

const NavOption: FC<NavOptionProps> = (props: NavOptionProps) => {
  const navigate = useNavigate();
  const setDrawerOpen = props.setDrawerOpen ?? (() => {});
  const btns = props.visibleButtons;

  const toNavigate = useCallback((url) => {
    setDrawerOpen(false);
    navigate(url);
  }, []);

  return (
    <>
      {options.map((it) => {
        if (btns && btns[it.code])
          return (
            <DrawerOption
              title={it.title}
              type={it.type}
              Icon={it.Icon}
              clickHandler={() => toNavigate(it.url)}
            />
          );
      })}
    </>
  );
};

/* Данные элементов меню */
const options = [
  {
    code: "main",
    type: "button",
    title: "Главная",
    Icon: HomeIcon,
    url: `${MainRoute.home_page}`,
  },
  {
    code: "search",
    type: "button",
    title: "Поиск",
    Icon: SearchIcon,
    url: `${MainRoute.project_search}`,
  },
  {
    code: "builders",
    type: "button",
    title: "Застройщики",
    Icon: ApartmentIcon,
    url: `${MainRoute.builder_search}`,
  },
  {
    code: "contactUs",
    type: "button",
    title: "Связь с нами",
    Icon: ContactSupportIcon,
    url: ``,
  },
] satisfies (IMenuOptionModel & { code: Keys<ButtonsVisibility> })[];

export default memo(NavOption);
