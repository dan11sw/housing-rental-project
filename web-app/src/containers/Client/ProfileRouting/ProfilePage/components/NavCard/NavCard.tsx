import { FC, useEffect } from "react";
import { ReactUtils } from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import styled from "styled-components";
import Card from "src/components/UI-rrain/Card/Card";
import UserInfo from "./components/UserInfo/UserInfo";
import NavMenu from "./components/NavMenu/NavMenu";
import React from "react";
import { ProfileMockData } from "../../mock-data";
import { useAppDispatch, useAppSelector } from "src/hooks/redux.hook";
import userAction from "src/store/actions/UserAction";

export interface INavCardParam {
  userId: string;
}

const NavCard: FC<INavCardParam> = ({ userId }) => {
  const userSelector = useAppSelector((state) => state.userReducer);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(userAction.getUserInfo());
  }, []);

  return (
    <NavCard_>
      <UserInfo user={userSelector.user} id={userId} />
      <NavMenu />
    </NavCard_>
  );
};

export default ReactMemoTyped(NavCard);

let NavCard_ = styled.section.attrs({ as: Card })`
  max-width: 370px;
  width: 100%;
  padding-right: 26px;
`;

NavCard_ = ReactMemoTyped(NavCard_);
