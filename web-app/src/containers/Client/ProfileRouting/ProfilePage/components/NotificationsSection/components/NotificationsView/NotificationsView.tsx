import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import styled from "styled-components";
import {mockData} from "./mockData";
import NotificationElement from "./components/NotificationElement/NotificationElement";
import {CommonStyled} from "src/styles/styled-common";
import col = CommonStyled.col;


const NotificationsView = () => {
  return <NotificationsView_>
    { mockData.notifications.map(it=><NotificationElement key={it.id} notification={it} />) }
  </NotificationsView_>
}
export default ReactMemoTyped(NotificationsView)


let NotificationsView_ = styled.section`
  ${col};
  max-width: 654px; width: 100%;
  gap: 32px;
`
NotificationsView_ = ReactMemoTyped(NotificationsView_)