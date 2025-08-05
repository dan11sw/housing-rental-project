import { ReactUtils } from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import styled from "styled-components";
import Card from "src/components/UI-rrain/Card/Card";
import ButtonLightCherry from "src/components/archive/UI-MUI/ButtonLightCherry/ButtonLightCherry";
import WidgetWithTitle from "src/components/UI-rrain/WidgetWithTitle/WidgetWithTitle";
import WidgetTitle from "src/components/UI-rrain/WidgetWithTitle/WidgetTitle";
import Input from "src/components/archive/UI-MUI/Input/Input";
import React from "react";
import { useAppSelector } from "src/hooks/redux.hook";

const ProfileEditCard = () => {
  const userSelector = useAppSelector((selector) => selector.userReducer);

  return (
    <form
      style={{ display: "contents" }}
      onSubmit={(ev) => ev.preventDefault()}
    >
      <ProfileEditCardElement>
        <WidgetWithTitle>
          <WidgetTitle>ФИО</WidgetTitle>
          <Input 
            placeholder="Иван" 
            value={
              userSelector.user?.surname + " " + userSelector.user?.name + " " + userSelector.user?.patronymic
            } 
          />
        </WidgetWithTitle>
        <WidgetWithTitle>
          <WidgetTitle>Город</WidgetTitle>
          <Input placeholder="Город или регион" />
        </WidgetWithTitle>
        <WidgetWithTitle>
          <WidgetTitle>Номер телефона</WidgetTitle>
          <Input placeholder="+7 (999) 999-00-00"/>
        </WidgetWithTitle>
        <WidgetWithTitle>
          <WidgetTitle>e-mail</WidgetTitle>
          <Input placeholder="mail@mail.ru" value={userSelector.user?.email} />
        </WidgetWithTitle>
        <WidgetWithTitle>
          <WidgetTitle>Дата рождения</WidgetTitle>
          <Input placeholder="__-__-____" />
        </WidgetWithTitle>
        <SubmitButton type="submit">Сохранить</SubmitButton>
      </ProfileEditCardElement>
    </form>
  );
};
export default ReactMemoTyped(ProfileEditCard);

let ProfileEditCardElement = styled.section.attrs({ as: Card })`
  width: 100%;
  max-width: 432px;
  gap: 16px;
`;
ProfileEditCardElement = ReactMemoTyped(ProfileEditCardElement);

let SubmitButton = styled(ButtonLightCherry)`
  &.MuiButton-root {
    width: 100%;
    margin-top: 32px;
  }
`;
SubmitButton = ReactMemoTyped(SubmitButton);
