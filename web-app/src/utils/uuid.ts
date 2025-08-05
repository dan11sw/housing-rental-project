import { empty } from "@rrainpath/ts-utils";


export namespace UuidUtil {
    export const getLastElementUUID = (uuid: string | empty):string => {
        if(!uuid){
            return "";
        }
        
        const elements = uuid.split("-");
        return elements[elements.length - 1];
    }
}