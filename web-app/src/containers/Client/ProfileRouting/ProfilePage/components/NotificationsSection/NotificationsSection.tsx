import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import NotificationsView from "./components/NotificationsView/NotificationsView";




const NotificationsSection = ()=>{
  return <section style={{ display: 'contents' }}>
    <NotificationsView/>
  </section>
}
export default ReactMemoTyped(NotificationsSection)

