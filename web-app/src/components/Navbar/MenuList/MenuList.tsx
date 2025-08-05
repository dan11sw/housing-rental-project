/* Библиотеки */
import * as React from "react";

/* Константы */
import { MainNavigate } from "src/constants/addresses/navigate/main.navigate";

/* Компоненты */
import {
  NavList,
  NavElement,
  NavText,
  ActiveIndicator,
} from "./MenuList.styled";
import { NavLink } from "react-router-dom";
import { useLayoutEffect, useRef, useState } from "react";
import { GetDimensions } from "../../../utils/GetDimensions";
import { Utils } from "../../../utils/utils";
import isPresent = Utils.isPresent;

export type ButtonsVisibility = {
  main?: boolean | undefined;
  search?: boolean | undefined;
  builders?: boolean | undefined;
  contactUs?: boolean | undefined;
};

export type MenuListProps = {
  setButtonsVisibility?: (buttonsVisibility: ButtonsVisibility) => void;
};

const MenuList = (props: MenuListProps) => {
  const setButtonsVisibility = props.setButtonsVisibility ?? (() => {});

  const navListRef = useRef<HTMLDivElement>(null);
  const [navListWidth, setNavListWidth] = useState(
    undefined as number | undefined
  );
  const extractNavListWidth = () => {
    if (navListRef.current) {
      const d = new GetDimensions(navListRef.current);
      setNavListWidth(d.clientWidth);
    }
  };
  const buttonW = 140;

  useLayoutEffect(() => {
    const navList = navListRef.current!;
    const resizeObserver = new ResizeObserver((entries) => {
      extractNavListWidth();
    });
    extractNavListWidth();
    resizeObserver.observe(navList);
    return () => {
      resizeObserver.disconnect();
    };
  }, [navListRef.current]);

  let buttonsWidth = 0;
  const buttonsVisibility = {
    main: true,
    search: true,
    builders: true,
    contactUs: true,
  };
  return (
    <NavList ref={navListRef}>
      {isPresent(navListWidth) &&
        MainNavigate.map((elProps) => {
          buttonsWidth += buttonW;
          if (buttonsWidth > navListWidth) {
            buttonsVisibility[elProps.code] = false;
            setButtonsVisibility({ ...buttonsVisibility });
            return undefined;
          } else {
            setButtonsVisibility({ ...buttonsVisibility });
          }
          return (
            <NavLink key={elProps.title + elProps.url} to={elProps.url}>
              <NavElement style={{ width: 140 }}>
                <ActiveIndicator />
                <NavText>{elProps.title}</NavText>
              </NavElement>
            </NavLink>
          );
        })}
    </NavList>
  );
};

export default React.memo(MenuList);
