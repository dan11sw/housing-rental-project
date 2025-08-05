import styled from "styled-components";
import React from "react";
import {SimpleSvgIcons} from "src/components/icons/SimpleSvgIcons";
import Cross2Ic = SimpleSvgIcons.Cross2Ic;
import {CommonStyled} from "src/styles/styled-common";


export namespace FormErrorToast {
  import row = CommonStyled.row;
  import center = CommonStyled.center;
  import col = CommonStyled.col;
  
  
  
  export const ToastErrorBox = styled.div`
    width: 100%;
    height: fit-content;
    ${col};
    gap: 4px;
    position: relative;
  `
  
  const ContentBox = styled.div`
    flex: 1;
    ${row};
  `
  const CloseBox = styled.div`
    width: 22px;
    height: 22px;
    padding: 4px;
    ${center};
    border-radius: 50%;
    
  `
  
  export type ErrorMsgProps = {
    children?: React.ReactNode
    dismiss?: ()=>void
  }
  export function ErrorMsg({ children, dismiss = ()=>{} }: ErrorMsgProps){
    return <ErrorMsg_ onClick={dismiss}>
      <ContentBox>{children}</ContentBox>
      <CloseBox><Cross2Ic mainColor='black' /></CloseBox>
    </ErrorMsg_>
  }
  const ErrorMsg_ = styled.div`
    position: absolute;
    top: 100%;
    left: 0;
    margin-top: 2px;
    width: 100%;
    height: fit-content;
    ${row};
    //background: #ff5858DD;
    background: #ff8787EE;
    border-radius: 8px;
    padding: 4px 6px;
    font: 400 16px/129% 'Futura PT';
    color: black;
    letter-spacing: 0.04em;
    z-index: 2;
    cursor: pointer;
    &:hover ${CloseBox} {
      background: #FFFFFF55;
    }
  `
}