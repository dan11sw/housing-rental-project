import {RoutesBuilder} from 'src/utils/route-utils/RoutesBuilder';




export namespace PageApartmentRouteConfig {
  import RouteDescription = RoutesBuilder.RouteDescription;
  
  
  export const apartmentRoutes = {
    path: 'apartment123',
    paths: {
      apartmentId: {
        
        path: ':apartmentId',
        params: {
          mode: 'mode',
        }
        
      },
    }
  } satisfies RouteDescription
  
  
}