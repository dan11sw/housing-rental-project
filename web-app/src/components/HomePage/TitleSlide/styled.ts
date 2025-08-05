import { memo } from "react";
import styled from "styled-components";
import ButtonGreen2 from "src/components/archive/UI-MUI-oldDesign/Button/ButtonGreen2/ButtonGreen2";

export const ButtonTitle = memo(styled(ButtonGreen2)`
  &.MuiButtonBase-root {
    width: 100%;
    height: 100%;
    border: 1px solid #f8f8f8;

    @media only screen and (min-width: 320px) and (max-width: 480px) {
      width: 90%;
    }

    @media only screen and (min-width: 480px) and (max-width: 768px) {
      width: 90%;
    }

    @media only screen and (min-width: 768px) and (max-width: 992px) {
      width: 90%;
    }
  }
`);
