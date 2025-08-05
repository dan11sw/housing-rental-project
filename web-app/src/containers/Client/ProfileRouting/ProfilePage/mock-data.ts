import ava from 'src/resources/images/ava-default-3.jpg'
import {Utils} from "src/utils/utils";
import empty = Utils.empty;


export namespace ProfileMockData {
  
  export const user = {
    id: 'eiuhd4985irjgbn34p0',
    ava: ava as string|empty, // url (включая data-url) к аватару пользователя
    name: 'Иван', // имя
    surname: 'Иванов', // фамилия
    patronymic: 'Иванович', // отчество
    city: 'Ангарск', // город
    phone: '+71234567890', // phone
    email: 'some.email@test.ru', // email
    birthDate: '2000-01-01', // дата рождения в формате yyyy-MM-dd
  }
  export type UserObject = typeof user
}

