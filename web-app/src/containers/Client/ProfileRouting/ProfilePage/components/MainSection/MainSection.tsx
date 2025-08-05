import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import NewsCard from "./components/NewsCard/NewsCard";
import ContactARealtorCard from "./components/ContactARealtorCard/ContactARealtorCard";




const MainSection = ()=>{
  return <section style={{ display: 'contents' }}>
    <NewsCard/>
    <ContactARealtorCard/>
  </section>
}
export default ReactMemoTyped(MainSection)

