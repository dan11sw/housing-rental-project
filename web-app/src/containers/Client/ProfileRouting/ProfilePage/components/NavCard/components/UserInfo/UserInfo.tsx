import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import React from "react";
import css from './UserInfo.module.scss'
import { ProfileMockData } from '../../../../mock-data';
import { IUserProfile } from "src/models/User/IUserModel";
import { UuidUtil } from "src/utils/uuid";
import { empty } from "@rrainpath/ts-utils";
import { getPublicAddress } from "src/utils/file";

export type UserInfoProps = {
  id: string | empty;
  user: IUserProfile | empty;
}
const UserInfo = (props: UserInfoProps) => {
  const { user, id } = props
  
  return <div className={css.userInfo}>
    <div className={css.imageBox}>
      <img className={css.ava} src={getPublicAddress(user?.avatar)} alt='Аватар пользователя'/>
      <div className={css.borderBox}>
        <div className={css.border}/>
      </div>
    </div>
    <div className={css.userId}>ID пользователя:<br/><span className={css.id}>{UuidUtil.getLastElementUUID(id)}</span></div>
    <div className={css.fio}>{user?.surname} {user?.name} {user?.patronymic}</div>
  </div>
}
export default ReactMemoTyped(UserInfo)


