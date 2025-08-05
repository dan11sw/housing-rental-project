import {NotificationObject} from "./components/NotificationElement/NotificationElement";
import {Utils} from "src/utils/utils";
import WithId = Utils.WithId;

const notifications: WithId<NotificationObject>[] = [...Array(3).keys()].map(i=>{
  if (i===0) return {
    id: i+'',
    title: 'Уведомление №1',
    subTitle: 'Риелтор',
    date: 'дата уведомления',
    text: 'Мы подобрали вам квартиру по вашему запросу. Свяжитесь с нами для дальнейшего чего-то.'
  }
  return {
    id: i+'',
    title: 'Новости',
    subTitle: 'дата отзыва 5.0',
    date: 'дата уведомления',
    text: 'Хочу поблагодарить Имя за её честность и оперативность. Снимали у нее квартиру, фото полностью соответствует действительности. Оплата по факту заселения. Спасибо большое, будем рекомендовать знакомым.'
  }
})






export const mockData = {
  notifications
}