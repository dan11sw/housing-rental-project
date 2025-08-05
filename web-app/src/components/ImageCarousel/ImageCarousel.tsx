import { Utils } from 'src/utils/utils';
import empty = Utils.empty;
import { ReactUtils } from 'src/utils/react-utils';
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import { ImageCarouselComponents } from './components';
import Frame = ImageCarouselComponents.Frame;
import ThreeImagesContainer = ImageCarouselComponents.ThreeImagesContainer;
import { MockData } from 'src/components/mock-data';
import { useMemo } from 'react';
import Image = ImageCarouselComponents.Image;
import NoImage = ImageCarouselComponents.NoImage;






export type ImagesCarouselProps = {
  images?: string[] // array of img urls
  selected?: number | empty
  setSelected?: (selected: number)=>void
}
const ImagesCarousel = (props: ImagesCarouselProps) => {
  //let { images, selected, setSelected } = props
  
  //if (!images || !images.length) images = MockData.noimageImages
  //selected ??= 0
  //setSelected ??= (()=>{})
  
  const images = useMemo(()=>{
    let images: undefined | (undefined|string)[] = props.images
    if (!images || !images.length) images = [...MockData.noimageImages]
    images.unshift(undefined)
    images.push(undefined)
    return images as (undefined|string)[]
  },[props.images])
  
  return <Frame>
    <ThreeImagesContainer>
      { images.map(it=>{
        if (it===undefined) return <NoImage/>
        return <Image key={it} src={it}/>
      }) }
    </ThreeImagesContainer>
  </Frame>
}
export default ReactMemoTyped(ImagesCarousel)