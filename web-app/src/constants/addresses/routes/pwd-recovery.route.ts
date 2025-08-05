import {RoutesBuilder} from 'src/utils/route-utils/RoutesBuilder';
import {Utils} from 'src/utils/utils';


export namespace PagePwdRecoveryRouteConfig {
  import RouteDescription = RoutesBuilder.RouteDescription;
  
  
  export const pwdRecoveryRoutes = {
    path: 'pwd-recovery',
    paths: {
      enterEmail: {
        
        path: 'enter-email',
        params: {
          backPath: 'back-path',
        }
        
      },
      enterNewPwd: {
        
        path: 'enter-new-pwd',
        params: {
          backPath: 'back-path',
          resetPwdToken: 'reset-pwd-token',
        }
        
      },
    }
  } satisfies RouteDescription
  
  
  
}





















