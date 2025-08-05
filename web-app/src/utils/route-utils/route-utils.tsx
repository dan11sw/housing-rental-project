import IRouteModel from "../../models/IRouteModel";
import {Route} from "react-router-dom";
import {Utils} from '../utils';

export namespace RouteUtils {
  
  
  export const IRouteModelToRoute = (routes: IRouteModel[]) => routes && routes.map(
    value => <Route key={value.path} path={value.path} element={<value.element />} />
  )
  
  
}

