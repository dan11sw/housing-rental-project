import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import React from "react";
import styled from "styled-components";
import {CommonStyled} from "src/styles/styled-common";
import row = CommonStyled.row;
import col = CommonStyled.col;
import center = CommonStyled.center;
import {Utils} from "src/utils/utils";
import empty = Utils.empty;



export type GalleryProps = {
  images: string[] // image urls
  onSelect?: ((url: string)=>void)|empty
}
const Gallery2then3 = ({ images, onSelect }: GalleryProps) => {
  
  let imgs = [...images] as Array<string|null>
  while(imgs.length>=3 && imgs.length<=4) imgs.push(null)
  
  const moreCnt = images.length - 4
  
  const onSelect2 = onSelect ?? undefined
  
  return <Frame>
    
    { imgs.length===1 && <Row>
      { images.slice(0,1).map(it=><SingleImageBox
        key={it}
        onClick={onSelect2 && (()=>onSelect2(it))}
      >
        <Image src={it}/>
      </SingleImageBox>) }
    </Row> }
    
    { imgs.length>=2 && <Row>
      { images.slice(0,2).map(it=><BigImageBox
        key={it}
        onClick={onSelect2 && (()=>onSelect2(it))}
      >
        <Image src={it}/>
      </BigImageBox>) }
    </Row> }
    
    { imgs.length>=3 && <Row>
      { images.slice(2,4).map(it=><SmallImageBox
        key={it}
        onClick={onSelect2 && (()=>onSelect2(it))}
      >
        <Image src={it}/>
      </SmallImageBox>) }
      { images.slice(4,5).map(it=><SmallImageBox
        key={it}
        onClick={onSelect2 && (()=>onSelect2(it))}
      >
        <Image src={it}/>
        { moreCnt>=2 && <Quantity>+{moreCnt}</Quantity> }
      </SmallImageBox>) }
    </Row> }
    
  </Frame>
}
export default ReactMemoTyped(Gallery2then3)




const Frame = styled.section`
  width: 100%;
  height: fit-content;
  ${col};
  gap: 16px;
`

const Row = styled.div`
  width: 100%;
  height: fit-content;
  ${row};
  gap: 16px;
`

const ImageBox = styled.div`
  flex: 1;
  width: 100%;
  ${center};
  grid: 'c' auto/auto;
  &>*{ grid-area: c; }
  ${p=>p.onClick && `cursor: pointer;`}
`
const SingleImageBox = styled(ImageBox)`
  aspect-ratio: 862 / 452;
`
const BigImageBox = styled(ImageBox)`
  aspect-ratio: 400 / 285;
`
const SmallImageBox = styled(ImageBox)`
  aspect-ratio: 262 / 151;
`
const Image = ReactMemoTyped(styled.img.attrs({
    alt: 'Картинка',
  }
)`
  width: 100%;
  height: 100%;
  object-position: center;
  object-fit: cover;
`)
const Quantity = styled.div`
  font: 500 36px/129% 'Futura PT';
  color: black;
`

