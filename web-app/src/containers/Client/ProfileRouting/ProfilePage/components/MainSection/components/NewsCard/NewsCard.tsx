import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import Card from "src/components/UI-rrain/Card/Card";
import CardTitleH4 from "src/components/UI-rrain/Card/CardTitleH4";
import styled from "styled-components";
import {mockData} from "./mockData";
import NewsElement from "./components/NewsElement/NewsElement";


const NewsCard = () => {
  return <NewsCardElement>
    <CardTitleH4 style={{ marginBottom: 9 }}>Новости</CardTitleH4>
    { mockData.news.map(it=><NewsElement key={it.id} newsElement={it} />) }
  </NewsCardElement>
}
export default ReactMemoTyped(NewsCard)


let NewsCardElement = styled.section.attrs({ as: Card })`
  width: 100%; max-width: 654px;
  gap: 32px;
`
NewsCardElement = ReactMemoTyped(NewsCardElement)