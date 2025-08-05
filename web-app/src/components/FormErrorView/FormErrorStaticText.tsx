import styled from "styled-components";
import React from "react";
import {SimpleSvgIcons} from "src/components/icons/SimpleSvgIcons";
import Cross2Ic = SimpleSvgIcons.Cross2Ic;
import {CommonStyled} from "src/styles/styled-common";


export namespace FormErrorStaticText {
  import col = CommonStyled.col;
  import rowWrap = CommonStyled.rowWrap;
  
  
  
  export const StaticTextErrorBox = styled.div`
    width: 100%;
    height: fit-content;
    ${col};
    gap: 2px;
    position: relative;
  `
  
  export type ErrorMsgProps = {
    children?: React.ReactNode
  }
  export function ErrorMsg({ children }: ErrorMsgProps){
    return <ErrorMsg_>
      {children}
    </ErrorMsg_>
  }
  const ErrorMsg_ = styled.div`
    position: absolute;
    top: 100%;
    left: 0;
    //margin-top: -1px;
    width: 100%;
    //min-height: 1em;
    height: fit-content;
    ${rowWrap};
    font: 400 14px/129% 'Futura PT';
    //color: black;
    color: #ff8787;
    letter-spacing: 0.04em;
  `
}