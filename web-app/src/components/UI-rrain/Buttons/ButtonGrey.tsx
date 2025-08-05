import styled from "styled-components";
import ButtonLightCherry from "./ButtonLightCherry/ButtonLightCherry";


const ButtonGrey = styled(ButtonLightCherry)`
  background: #DCDCDC;
  color: black;
  
  --ripple-color: black;

  &:active, &:focus-visible, &:hover{
    background: #eee;
  }
`
export default ButtonGrey