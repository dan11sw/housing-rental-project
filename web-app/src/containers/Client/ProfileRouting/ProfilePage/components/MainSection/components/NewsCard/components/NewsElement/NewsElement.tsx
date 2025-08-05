import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import styled from "styled-components";
import CardTitleH4 from "src/components/UI-rrain/Card/CardTitleH4";
import {CommonStyled} from "src/styles/styled-common";
import col = CommonStyled.col;


export type NewsElement = {
  title: string
  date: string
  text: string
}

export type NewsElementProps = {
  newsElement: NewsElement
}

const NewsElement = (props: NewsElementProps) => {
  const { title, date, text } = props.newsElement
  return <NewsContainer>
    <CardTitleH4>{title}</CardTitleH4>
    <Date>{date}</Date>
    <Text>{text}</Text>
  </NewsContainer>
}
export default ReactMemoTyped(NewsElement)


let NewsContainer = styled.article`
  ${col};
  width: 100%;
  gap: 8px;
`
NewsContainer = ReactMemoTyped(NewsContainer)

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

