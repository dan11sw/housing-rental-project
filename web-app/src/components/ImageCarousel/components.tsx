import styled from '@emotion/styled';
import { CommonEmotion } from 'src/styles/emotion-common';


export namespace ImageCarouselComponents {
  import row = CommonEmotion.row
  
  
  export const Frame = styled.section`
    ${row};
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: #00ffff77;
  `
  export const ThreeImagesContainer = styled.div`
    height: 100%;
    min-width: 300%;
    translate: -33.3333333333%;
    background: #ff000077;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    place-items: stretch;
  `
  export const NoImage = styled.div`
    width: 100%;
    height: 100%;
  `
  export const Image = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  `
  
}