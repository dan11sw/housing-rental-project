/* Библиотеки */
import React from "react";
import styled from "styled-components";
import {CommonStyled} from 'src/styles/styled-common';
import center = CommonStyled.center;
import row = CommonStyled.row;

export const NavbarLogoBox = React.memo(styled.div`
  height: 100%;
  width: fit-content;
  ${center};
  padding-left: 68px;
  padding-right: 32px;
  @media (max-width: 850px){
    padding: 0 16px;
  }
`);

export const Navigate = React.memo(styled.nav`
  width: clamp(200px, 100%, 1920px);
  height: 80px;
  box-sizing: border-box;
  background: rgba(252, 252, 252, 0.24);
  backdrop-filter: blur(4px);
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.15);
  
  /*${center};
  grid-template-areas:
  "A A B B   B B B B   C C C C"
  "A A B B   B B B B   C C C C"
  "A A B B   B B B B   C C C C";*/
  ${row};
  
  position: relative;
`);