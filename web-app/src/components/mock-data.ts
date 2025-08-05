
import buildingExample1 from 'src/resources/images/examples/building-example-1.webp'
import buildingExample2 from 'src/resources/images/examples/building-example-2.webp'
import buildingExample3 from 'src/resources/images/examples/building-example-3.jpg'
import homePage from 'src/resources/images/home_page.jpg';
import imagePlaceholder from 'src/resources/images/image-placeholder.png'
import mainPageBgc from 'src/resources/images/main-page-bgc.jpg'
import neonSunrise from 'src/resources/images/examples/neon-sunrise-web.jpg'
import retrowave1 from 'src/resources/images/examples/retrowave-1.png';
import hotlineMiami2 from 'src/resources/images/examples/wallpaper-Hotline-Miami-2---Wrong-Number2560x1440.jpg';
import needMoreAcidMarkII from 'src/resources/images/examples/need_more_acid_mark_ii.jpg';
import retrowave2 from 'src/resources/images/examples/Retrowave_(2).jpg';
import noimage_ from 'src/resources/images/noimage.webp';





export namespace MockData {
  
  export const noimage = noimage_
  
  export const noimageImages = [noimage]
  
  export const buildingImages = [buildingExample1,buildingExample2,buildingExample3]
  
  export const manyImages = [
    buildingExample1, buildingExample2, buildingExample3,
    homePage, imagePlaceholder, mainPageBgc,
    neonSunrise, retrowave1, hotlineMiami2,
    needMoreAcidMarkII, retrowave2
  ]
  
}