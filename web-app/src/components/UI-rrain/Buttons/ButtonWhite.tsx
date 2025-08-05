import styled from "styled-components";
import ButtonLightCherry from "./ButtonLightCherry/ButtonLightCherry";


const ButtonWhite = styled(ButtonLightCherry)`
  background: #F8F8F8;
  & .rrainuiBorder {
    border: 1px solid #424041;
  }
  color: #8B8B8B;
  
  --ripple-color: black;

  &:active, &:focus-visible, &:hover{
    background: #eee;
  }
`
export default ButtonWhite