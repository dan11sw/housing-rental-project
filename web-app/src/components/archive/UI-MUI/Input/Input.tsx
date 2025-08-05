import styled from "styled-components";
import {TextField} from "@mui/material";
import React from "react";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;


let Input = styled(TextField).attrs({
  variant: 'outlined',
  type: 'text',
})`
  /*fieldset { // рамка
    border: 1px solid #8B8B8B;
    border-radius: 0;
  }*/
  &.MuiFormControl-root {
    //width: 100%; height: 59px;
  }
  &.MuiInputBase-root {
    //width: 100%; height: 59px;
  }
  &.MuiTextField-root { // input container
    width: 100%;
    padding-right: 0;
    padding-left: 0;
  }
  .MuiOutlinedInput-notchedOutline { // рамка
    border: 1px solid #8B8B8B;
    border-radius: 8px;
  }
  .MuiOutlinedInput-root {
    height: 59px;
    &.Mui-focused {
      .MuiOutlinedInput-notchedOutline {
        border: 2px solid #8B8B8B; // рамка, когда инпут в фокусе
      }
    }
  }
  .MuiOutlinedInput-input { // input
    box-sizing: border-box;
    padding: 16px;
    font: 500 18px/150% 'Futura PT';
    letter-spacing: 0.05em;
    color: black;
    ::placeholder {
      color: #8B8B8B;
      opacity: 1;
    }
  }
`
export default ReactMemoTyped(Input)