import React from 'react';
import styled from 'styled-components';
import { NavLink } from 'react-router-dom';
import { CommonStyled } from 'src/styles/styled-common';
import row = CommonStyled.row;
import center = CommonStyled.center;
import centerAll = CommonStyled.centerAll;
import { ReactUtils } from '../../../utils/react-utils';
import ReactMemoTyped = ReactUtils.ReactMemoTyped;

export const NavList = ReactMemoTyped(styled.div`
  flex: 1;
  height: 100%;
  ${row};
  justify-content: end;
  margin-right: 24px;
  overflow-y: hidden;
`);

export const NavElement = React.memo(styled.div`
  ${centerAll};
  //width: 140px; // устанавливается в коде
  height: 100%;
`);
export const NavText = styled.div`
  font: 500 18px/150% 'Futura PT';
  color: black;
  letter-spacing: 0.05em;
`
export const ActiveIndicator = styled.div`
  display: none;
  .active & {
    display: block;
  }
  height: 3px;
  background: #BB2649;
  border-radius: 8px;
  place-self: end stretch;
  margin: 0 5px;
`