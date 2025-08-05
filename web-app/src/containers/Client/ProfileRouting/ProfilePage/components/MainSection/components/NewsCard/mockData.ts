import {NewsElement} from "./components/NewsElement/NewsElement";
import {Utils} from "src/utils/utils";
import WithId = Utils.WithId;

const news: WithId<NewsElement>[] = [...Array(3).keys()].map(i=>({
  id: i+'',
  title: 'Фамилия Имя',
  date: 'дата отзыва 5.0',
  text: 'Хочу поблагодарить Имя за её честность и оперативность. Снимали у нее квартиру, фото полностью соответствует действительности. Оплата по факту заселения. Спасибо большое, будем рекомендовать знакомым.'
}))






export const mockData = {
  news
}