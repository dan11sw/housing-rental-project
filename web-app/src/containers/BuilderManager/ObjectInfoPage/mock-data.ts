
import buildingExample1 from 'src/resources/images/examples/building-example-1.webp';
import buildingExample2 from 'src/resources/images/examples/building-example-2.webp';
import buildingExample3 from 'src/resources/images/examples/building-example-3.jpg';
import homePage from 'src/resources/images/home_page.jpg';
import imagePlaceholder from 'src/resources/images/image-placeholder.png'
import mainPageBgc from 'src/resources/images/main-page-bgc.jpg'
import neonSunrise from 'src/resources/images/examples/neon-sunrise-web.jpg'
import retrowave1 from 'src/resources/images/examples/retrowave-1.png';
import hotlineMiami2 from 'src/resources/images/examples/wallpaper-Hotline-Miami-2---Wrong-Number2560x1440.jpg';
import needMoreAcidMarkII from 'src/resources/images/examples/need_more_acid_mark_ii.jpg';
import retrowave2 from 'src/resources/images/examples/Retrowave_(2).jpg';
import {FlatsTable} from "./components/FlatsTable/FlatsTable";
import { Utils } from 'src/utils/utils';




export namespace MockData {
  import Floor = FlatsTable.Floor;
  import Flat = FlatsTable.Flat;
  import nextId = Utils.nextId;
  
  
  
  export const objectInfo = [
    { title: 'Срок сдачи', items: ['Март 2023 года'] },
    { title: 'Оплата', items: ['ДКП','Ипотека','Рассрочка: 70% первый взнос, 30% на 3 месяца'] },
    { title: 'Характеристики', items: ['Бизнес-класс','Управляющая компания','Закрытая охраняемая территория','1,5 км до моря','Черновая отделка','Вид на горы, море, парк, атриум'] },
    { title: 'Коммуникации', items: ['Центральное отопление','Водоснабжение и канализация','Электричество'] },
  ]
  
  
  
  export const floors0: Floor[] = [
    { number: 1, firstFlatNumber: 1, lastFlatNumber: 5 },
    { number: 2, firstFlatNumber: 6, lastFlatNumber: 9 },
    { number: 3, firstFlatNumber: 10, lastFlatNumber: 19 },
    { number: 4, firstFlatNumber: 20, lastFlatNumber: 31 },
  ]
  export const flats0: Flat[] = [
    { number: 1, floor: 1, state: 'free', id: nextId() },
    { number: 2, floor: 1, state: 'promotions', id: nextId() },
    { number: 3, floor: 1, state: 'reserve', id: nextId() },
    { number: 4, floor: 1, state: 'sold', id: nextId() },
    { number: 5, floor: 1, state: 'na', id: nextId() },
    
    { number: 6, floor: 2, state: 'free', id: nextId() },
    { number: 7, floor: 2, state: 'promotions', id: nextId() },
    { number: 8, floor: 2, state: 'reserve', id: nextId() },
    { number: 9, floor: 2, state: 'sold', id: nextId() },
    { number: 10, floor: 2, state: 'na', id: nextId() },
    
    { number: 11, floor: 3, state: 'free', id: nextId() },
    { number: 12, floor: 3, state: 'promotions', id: nextId() },
    { number: 13, floor: 3, state: 'reserve', id: nextId() },
    { number: 14, floor: 3, state: 'sold', id: nextId() },
    { number: 15, floor: 3, state: 'na', id: nextId() },
    { number: 19, floor: 3, state: 'free', id: nextId() },
    
    { number: 22, floor: 4, state: 'free', id: nextId() },
    { number: 23, floor: 4, state: 'promotions', id: nextId() },
    { number: 27, floor: 4, state: 'reserve', id: nextId() },
  ]
  
  
  export const floors = [
    { number: 1, firstFlatNumber: 1, lastFlatNumber: 10 },
    { number: 2, firstFlatNumber: 11, lastFlatNumber: 20 },
    { number: 3, firstFlatNumber: 21, lastFlatNumber: 30 },
    { number: 4, firstFlatNumber: 31, lastFlatNumber: 40 },
    { number: 5, firstFlatNumber: 41, lastFlatNumber: 50 },
    { number: 6, firstFlatNumber: 51, lastFlatNumber: 60 },
  ]
  export const flats: Flat[] = [
    { number: 1, floor: 1, state: 'sold', id: nextId() },
    { number: 2, floor: 1, state: 'sold', id: nextId() },
    { number: 3, floor: 1, state: 'sold', id: nextId() },
    { number: 4, floor: 1, state: 'sold', id: nextId() },
    { number: 5, floor: 1, state: 'sold', id: nextId() },
    { number: 6, floor: 1, state: 'sold', id: nextId() },
    { number: 7, floor: 1, state: 'sold', id: nextId() },
    { number: 8, floor: 1, state: 'sold', id: nextId() },
    { number: 9, floor: 1, state: 'sold', id: nextId() },
    { number: 10, floor: 1, state: 'sold', id: nextId() },
    
    { number: 11, floor: 2, state: 'sold', id: nextId() },
    { number: 12, floor: 2, state: 'sold', id: nextId() },
    { number: 13, floor: 2, state: 'sold', id: nextId() },
    { number: 14, floor: 2, state: 'sold', id: nextId() },
    { number: 15, floor: 2, state: 'sold', id: nextId() },
    { number: 16, floor: 2, state: 'sold', id: nextId() },
    { number: 17, floor: 2, state: 'sold', id: nextId() },
    { number: 18, floor: 2, state: 'sold', id: nextId() },
    { number: 19, floor: 2, state: 'sold', id: nextId() },
    { number: 20, floor: 2, state: 'free', id: nextId() },
    
    { number: 21, floor: 3, state: 'sold', id: nextId() },
    { number: 22, floor: 3, state: 'sold', id: nextId() },
    { number: 23, floor: 3, state: 'sold', id: nextId() },
    { number: 24, floor: 3, state: 'sold', id: nextId() },
    { number: 25, floor: 3, state: 'sold', id: nextId() },
    { number: 26, floor: 3, state: 'sold', id: nextId() },
    { number: 27, floor: 3, state: 'sold', id: nextId() },
    { number: 28, floor: 3, state: 'sold', id: nextId() },
    { number: 29, floor: 3, state: 'sold', id: nextId() },
    { number: 30, floor: 3, state: 'free', id: nextId() },
    
    { number: 31, floor: 4, state: 'sold', id: nextId() },
    { number: 32, floor: 4, state: 'sold', id: nextId() },
    { number: 33, floor: 4, state: 'sold', id: nextId() },
    { number: 34, floor: 4, state: 'sold', id: nextId() },
    { number: 35, floor: 4, state: 'sold', id: nextId() },
    { number: 36, floor: 4, state: 'sold', id: nextId() },
    { number: 37, floor: 4, state: 'sold', id: nextId() },
    { number: 38, floor: 4, state: 'sold', id: nextId() },
    { number: 39, floor: 4, state: 'sold', id: nextId() },
    { number: 40, floor: 4, state: 'free', id: nextId() },
    
    { number: 41, floor: 5, state: 'sold', id: nextId() },
    { number: 42, floor: 5, state: 'sold', id: nextId() },
    { number: 43, floor: 5, state: 'sold', id: nextId() },
    { number: 44, floor: 5, state: 'sold', id: nextId() },
    { number: 45, floor: 5, state: 'sold', id: nextId() },
    { number: 46, floor: 5, state: 'sold', id: nextId() },
    { number: 47, floor: 5, state: 'sold', id: nextId() },
    { number: 48, floor: 5, state: 'sold', id: nextId() },
    { number: 49, floor: 5, state: 'sold', id: nextId() },
    { number: 50, floor: 5, state: 'free', id: nextId() },
    
    { number: 51, floor: 6, state: 'sold', id: nextId() },
    { number: 52, floor: 6, state: 'sold', id: nextId() },
    { number: 53, floor: 6, state: 'sold', id: nextId() },
    { number: 54, floor: 6, state: 'sold', id: nextId() },
    { number: 55, floor: 6, state: 'sold', id: nextId() },
    { number: 56, floor: 6, state: 'sold', id: nextId() },
    { number: 57, floor: 6, state: 'sold', id: nextId() },
    { number: 58, floor: 6, state: 'sold', id: nextId() },
    { number: 59, floor: 6, state: 'sold', id: nextId() },
    { number: 60, floor: 6, state: 'free', id: nextId() },
  ]
  
  
  
  export const photos = [
    buildingExample1, buildingExample2, buildingExample3,
    homePage, imagePlaceholder, mainPageBgc,
    neonSunrise, retrowave1, hotlineMiami2,
    needMoreAcidMarkII, retrowave2
  ]
  
}