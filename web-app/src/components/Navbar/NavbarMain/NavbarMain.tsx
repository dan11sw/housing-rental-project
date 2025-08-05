/* Библиотеки */
import React from 'react';

/* Компоненты */
import NavbarMenu from '../NavbarMenu';
import {NavbarLogoBox, Navigate} from './NavbarMain.styled';

/* Изображения */
import {SimpleSvgIcons} from 'src/components/icons/SimpleSvgIcons';
import LogoIc = SimpleSvgIcons.LogoIc;

const NavbarMain = () => {
  return (
    <Navigate>
      <NavbarLogoBox>
        <LogoIc mainColor="black" style={{minWidth: 60}}/>
      </NavbarLogoBox>
      <NavbarMenu/>
    </Navigate>
  )
}

export default React.memo(NavbarMain);