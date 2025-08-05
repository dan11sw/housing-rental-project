import styled from "styled-components";
import { CommonStyled } from "src/styles/styled-common";
import center = CommonStyled.center;
import ButtonSimpleWhite from "src/components/UI-rrain/Buttons/ButtonSimpleWhite";
import row = CommonStyled.row;
import { ReactUtils } from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;

export const WrapperMenu = styled.div`
  max-width: 464px;
  flex: 1;
  justify-self: end;
  @media (max-width: 600px) {
    max-width: 91px;
  }
  height: 100%;
  border-left: 1px solid #8b8b8b;
  box-sizing: border-box;
  ${center};
`;

export const MenuButton2 = styled(ButtonSimpleWhite)`
  width: 100%;
  height: 100%;
  font: 500 18px/150% "Futura PT";
  color: black;
  letter-spacing: 0.05em;
  @media (max-width: 600px) {
    font: 400 16px/150% "Futura PT";
    letter-spacing: 0.055em;
  }
`;

export const NavbarUserInfoFrame = styled.section`
  width: 100%;
  height: 100%;
  ${row};
  align-items: center;
  padding-left: 7px;
`;

export const IconButtonBox = styled(ButtonSimpleWhite).attrs({
  rippleMode: "center",
  rippleAnimationDurationPer200px: 3000,
})`
  width: 58px;
  aspect-ratio: 1;
  border-radius: 50%;
`;

export const UserInfoBox = styled(ButtonSimpleWhite)`
  height: 100%;
  flex: 1;
  ${row};
  padding: 0 16px;
  gap: 16px;
`;

export const Avatar = ReactMemoTyped(styled.img`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center;
`);

export const TextName = styled.div`
  font: 500 18px/150% "Futura PT";
  color: black;
  letter-spacing: 0.05em;
`;
