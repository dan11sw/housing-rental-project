import { RoutesBuilder } from "src/utils/route-utils/RoutesBuilder";
import jwtDecode from "jwt-decode";
import store from "src/store/store";

/* Пространство имён PageProfileRouteConfig */
export namespace PageProfileRouteConfig {
  import RouteDescription = RoutesBuilder.RouteDescription;
  
  export const profileRoutes = {
    path: "profile",
    paths: {
      userId: {
        path: ":userId",
        paths: {
          main: "main",
          profile: "profile",
          favorites: "favorites",
          messages: "messages",
          notifications: "notifications",
          mortgage: "mortgage",
        }
      },
    },
  } satisfies RouteDescription;
}
