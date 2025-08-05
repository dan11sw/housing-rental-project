import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import styled from "styled-components";
import CardTitleH4 from "src/components/UI-rrain/Card/CardTitleH4";
import CardTitleH3 from "src/components/UI-rrain/Card/CardTitleH3";
import Card from "src/components/UI-rrain/Card/Card";


export type NotificationObject = {
  title: string
  subTitle: string
  date: string
  text: string
}

export type NotificationElementProps = {
  notification: NotificationObject
}

const NotificationElement = (props: NotificationElementProps) => {
  const { title, subTitle, date, text } = props.notification
  return <NotificationElement_>
    <CardTitleH3 style={{ marginBottom: 24 }}>{title}</CardTitleH3>
    <CardTitleH4>{subTitle}</CardTitleH4>
    <Date>{date}</Date>
    <Text>{text}</Text>
  </NotificationElement_>
}
export default ReactMemoTyped(NotificationElement)


let NotificationElement_ = styled.article.attrs({ as: Card })`
  width: 100%;
  gap: 8px;
`
NotificationElement_ = ReactMemoTyped(NotificationElement_)

let Date = styled.div`
  font: 400 16px/150% 'Futura PT';
  letter-spacing: 0.05em;
  color: black;
`
Date = ReactMemoTyped(Date)

let Text = styled.div`
  font: 500 18px/150% 'Futura PT';
  letter-spacing: 0.05em;
  color: #8B8B8B;
`
Text = ReactMemoTyped(Text)

