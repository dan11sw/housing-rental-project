import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import FavoritesView from "./components/ProjectsView/ProjectsView";




const FavoritesSection = ()=>{
  return <section style={{ display: 'contents' }}>
    <FavoritesView/>
  </section>
}
export default ReactMemoTyped(FavoritesSection)

