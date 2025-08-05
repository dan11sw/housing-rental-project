import React from "react";
import styled from "styled-components";
import {Button} from "@mui/material";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;



let ButtonLightCherry = styled(Button)`
  &.MuiButton-root {
    width: fit-content; height: fit-content;
    padding: 16px 32px;

    background-color: #BB2649;
    border-radius: 8px;
    
    text-transform: none;
    font: 500 18px/150% 'Futura PT';
    color: #F8F8F8;
    letter-spacing: 0.05em;
    
    &:hover {
      background-color: #BB2649;
    }
  }
`
export default ReactMemoTyped(ButtonLightCherry)