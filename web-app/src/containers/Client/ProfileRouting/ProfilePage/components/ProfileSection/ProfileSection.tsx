import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import ProfileEditCard from "./components/ProfileEditCard/ProfileEditCard"

const ProfileSection = ()=>{
  return <section style={{ display: 'contents' }}>
    <ProfileEditCard/>
  </section>
}
export default ReactMemoTyped(ProfileSection)