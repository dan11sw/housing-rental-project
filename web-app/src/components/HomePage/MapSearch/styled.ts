import styled from "styled-components";
import { CommonStyled } from "src/styles/styled-common";
import { Button } from "@mui/material";

export const ButtonSearch = styled(Button)`
  && {
    background-color: #bb2649;
    border-radius: 0;
    border-radius: 8px;
    padding: 16px 34px;
    text-transform: none;
    ${CommonStyled.fontControl}

    &:hover {
      background-color: #c2bebe;
    }
  }
`;