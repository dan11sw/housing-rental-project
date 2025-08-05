import jwtDecode from "jwt-decode";

export namespace TokenUtil {
    export type JwtDecode = {
        auth_types_id: string | null;
        exp: number;
        iat: number;
        token_api: string | null;
        users_id: string | null;
      };
      
    export const getObjectByToken = (token: string) => {
        try {
          const obj = jwtDecode(token) as JwtDecode;
          return obj;
        } catch (e) {
          return null;
        }
    };
};