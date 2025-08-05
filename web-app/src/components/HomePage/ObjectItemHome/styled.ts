import styled from "styled-components";
import { CommonStyled } from "src/styles/styled-common";
import { Button } from "@mui/material";

export const ButtonView = styled(Button)`
  && {
    margin-top: 4px;
    background-color: rgb(134, 134, 255);
    border-radius: 8px;
    text-transform: none;
    ${CommonStyled.fontControl}
    font-size: 16px;
    height: 32px;

    &:hover {
      background-color: #c2bebe;
    }
  }
`;