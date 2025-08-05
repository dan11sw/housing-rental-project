import styled, {keyframes} from "styled-components";
import ButtonLightCherry from "src/components/UI-rrain/Buttons/ButtonLightCherry/ButtonLightCherry";
import {CommonStyled} from "src/styles/styled-common";




export namespace Components {
  
  import page = CommonStyled.page;
  import pageElement = CommonStyled.pageElement;
  import center = CommonStyled.center;
  import col = CommonStyled.col;
  import abs = CommonStyled.abs;
  
  
  
  export const Page = styled.main`
    ${page}
  `
  
  
  export const PageElement = styled.section`
    ${pageElement};
    min-height: 100vh;
    ${center};
  `
  
  
  export const Content = styled.div`
    ${col};
    max-width: fit-content; width: 100%;
    height: fit-content;
    place-items: center;
    gap: 24px;
  `
  
  
  export const Title = styled.h1`
    margin: 0;
    font: 900 48px/129% 'Futura PT';
    color: black;
    @media (max-width: 900px){
      font: 500 36px/129% 'Futura PT';
    }
  `
  
  
  export const Subcontent = styled.div`
    ${col};
    max-width: 400px; width: 100%;
    height: fit-content;
    gap: 24px;
  `
  
  
  export const rotateAnim = keyframes`
    from { rotate: 0turn }
    to   { rotate: 1turn }
  `
  export const Button = styled(ButtonLightCherry)`
    margin-top: 8px;
  
    
    .rrainuiBorder {
      /*
      &::after {
        ${abs};
        content: '';
        display: flex;
        background-size: 200% 200%;
        background-position: -50% -50%;
        background-image: conic-gradient(from 0turn, transparent 20%, #08f, #f03);
        animation: ${rotateAnim} 3s linear infinite;
      }
      */
    }
    
    
  `
  
  export const RedirectMessage = styled.div`
    font: 500 18px/150% 'Futura PT';
    color: black;
    letter-spacing: 0.05em;
    .emailSpan {
      color: #0066cc;
    }
  `
  
}