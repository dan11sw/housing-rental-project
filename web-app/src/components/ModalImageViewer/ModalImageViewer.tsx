import React, {useEffect, useRef, useState} from 'react'
import css from './ModalImageViewer.module.scss'
import {SimpleSvgIcons} from "src/components/icons/SimpleSvgIcons";
import Cross2Ic = SimpleSvgIcons.Cross2Ic;
import styled from "styled-components";
import {Utils} from "src/utils/utils";
import mod = Utils.mod
import classNames from "classnames";
import HorizontalScrollbar from "src/components/HorizontalScrollbar/HorizontalScrollbar";
import {GetDimensions} from "src/utils/GetDimensions";
import {useScrollbar} from "src/components/HorizontalScrollbar/useScrollbar";
import {useDisableHtmlScroll} from "src/hooks/useDisableHtmlScroll/useDisableHtmlScroll";
import empty = Utils.empty;
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import Arrow2ForwardIc = SimpleSvgIcons.Arrow2ForwardIc;



// todo отображать что-нибудь, когда нет картинок
export type ModalImageViewerProps = {
  onClose?: (()=>void) | undefined
  images?: string[] | empty // image urls
  defaultSelectedImage?: string | empty
}
const ModalImageViewer = (props: ModalImageViewerProps) => {
  const onClose = props.onClose ?? (()=>{})
  const propsImages = props.images ?? []
  const defaultSelectedImage = props.defaultSelectedImage ?? propsImages[0]
  
  const getDefaultSelectedIndex = () => {
    let index = propsImages.findIndex(it=>it===defaultSelectedImage)
    if (index===-1) index = 0
    return index
  }
  const [selected, setSelected] = useState(getDefaultSelectedIndex)
  const [images, setImages] = useState(propsImages)
  useEffect(()=>{
    let newSelected = propsImages.findIndex(it=>it===images[selected])
    if (newSelected===-1) newSelected = 0
    setSelected(newSelected)
    setImages(propsImages)
  },[propsImages])
  
  
  
  // disables scroll of faded page
  useDisableHtmlScroll()
  
  
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const selectedRef = useRef<HTMLDivElement>(null)
  
  
  const { scrollProps, onContainerScroll, setContainerScroll, canScroll } = useScrollbar(containerRef, contentRef)
  
  
  // autoscroll to selected image if it is not visible at all
  useEffect(()=>{
    const container = containerRef.current!
    const selected = selectedRef.current!
    const cd = new GetDimensions(container)
    const sd = new GetDimensions(selected)
    if (sd.right<=cd.left) container.scrollTo({ left: cd.scrollLeft-(cd.left-sd.left) })
    else if (sd.left>=cd.right) container.scrollTo({ left: cd.scrollLeft+(sd.right-cd.right) })
  },[selected])
  
  
  const moveLeft = () => {
    setSelected(mod(selected-1, images.length))
  }
  const moveRight = () => {
    setSelected(mod(selected+1, images.length))
  }
  
  
  return <div className={css.fade}>
    <div className={css.frame}>
      
      <div className={css.position}>{selected+1} / {images.length}</div>
      
      <div className={css.crossContainer} onClick={onClose}>
        <Cross/>
      </div>
      
      <div className={css.arrowLeft}>
        <div className={css.container}>
          <div className={css.box} onClick={moveLeft}>
            <ArrowBack/>
          </div>
        </div>
      </div>
      
      <img className={css.image} src={images[selected]} />
      
      <div className={css.arrowRight}>
        <div className={css.container}>
          <div className={css.box} onClick={moveRight}>
            <ArrowFwd/>
          </div>
        </div>
      </div>
      <div ref={containerRef} className={css.imageListFrame} onScroll={onContainerScroll}>
        <div ref={contentRef} className={css.box}>
          { images.map((it,i)=><div
            ref={it===propsImages[selected] ? selectedRef : undefined}
            key={it}
            className={classNames(css.imagePreview, {[css.selected]: it===images[selected] })}
          >
            <img
              className={css.image}
              src={it}
              onClick={()=>setSelected(i)}
            />
          </div>) }
        </div>
      </div>
      { canScroll && <HorizontalScrollbar_ scrollProps={scrollProps} setContainerScroll={setContainerScroll}/> }
    </div>
  </div>
}
export default ReactMemoTyped(ModalImageViewer)



let Cross = styled(Cross2Ic).attrs({
  width: 17, height: 17,
  mainColor: '#F8F8F8',
})``


let ArrowFwd = styled(Arrow2ForwardIc).attrs({
  width: 18, height: 18,
  mainColor: '#F8F8F8',
})``


let ArrowBack = styled(Arrow2ForwardIc).attrs({
  width: 18, height: 18,
  mainColor: '#F8F8F8',
})`
  transform: rotate(180deg);
`

let HorizontalScrollbar_ = styled(HorizontalScrollbar)`
  grid-area: scroll;
`

