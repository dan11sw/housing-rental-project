import styled from "styled-components";
import ButtonLightCherry from "./ButtonLightCherry/ButtonLightCherry";


const ButtonSimpleWhite = styled(ButtonLightCherry)`
  background: rgba(252, 252, 252, 0.24);
  border-radius: 0;
  & .rrainuiBorder {
    border: none;
  }
  color: black;
  
  --ripple-color: black;

  &:active, &:focus-visible, &:hover{
    background: #eee;
  }
`
export default ButtonSimpleWhite