import {Navigate, Route, Routes} from "react-router-dom";
import EnterEmail from "./components/EnterEmailPage/EnterEmailPage";
import EnterNewPwdPage from "./components/EnterNewPwdPage/EnterNewPwdPage";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import {RootRoutes} from 'src/constants/addresses/routes/main.route';



const PwdRecoveryRouting = ()=>{
  return <Routes>
    <Route path={RootRoutes.pwdRecovery.enterEmail.path} element={<EnterEmail/>}/>
    <Route path={RootRoutes.pwdRecovery.enterNewPwd.path} element={<EnterNewPwdPage/>}/>
    <Route path='*' element={<Navigate to={RootRoutes.pwdRecovery.enterEmail.path} replace={true}/>}/>
  </Routes>
}
export default ReactMemoTyped(PwdRecoveryRouting)