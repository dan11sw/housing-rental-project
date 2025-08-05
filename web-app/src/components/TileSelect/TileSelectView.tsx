import React, {useImperativeHandle, useRef} from "react"
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import styled from 'styled-components';
import {CommonStyled} from "src/styles/styled-common";
import classNames from "classnames";
import {UseTileSelect} from "./useTileSelect";




export namespace TileSelectView {
  
  import rowWrap = CommonStyled.rowWrap;
  import center = CommonStyled.center;
  import TileData = UseTileSelect.TileData;
  
  
  
  
  export type TileUpdater = (tile: TileData) => void
  
  
  
  export type TileSelect1Props = JSX.IntrinsicElements['section'] & {
    tiles: TileData[]
    onTileSelect: TileUpdater
  }
  let TileSelect_ = React.forwardRef<HTMLDivElement,TileSelect1Props>(
  (props , forwardedRef) => {
    const { tiles, onSelect, ...restProps } = props
  
    const ref = useRef<HTMLDivElement>(null)
    useImperativeHandle(forwardedRef, ()=>ref.current!,[])
    
    return <TileSelect__ {...restProps} ref={ref}>
      { props.tiles.map(it=><Tile
        key={it.id+it.idType}
        tile={it}
        onTileSelect={props.onTileSelect}
      />) }
    </TileSelect__>
  })
  export const TileSelect = ReactMemoTyped(TileSelect_)
  
  const TileSelect__ = styled.section.attrs(p=>({
    className: classNames(p.className,'rrainuiFrame') as string|undefined
  }))`
    width: 100%;
    height: fit-content;
    ${rowWrap};
    gap: 16px;
  `
  
  
  
  
  
  export type TileProps = {
    tile: TileData
    onTileSelect: TileUpdater
  }
  let Tile = ({ tile, onTileSelect }: TileProps) => {
    const { id, idType, value, selected } = tile
    return <Tile_
      onClick={()=>onTileSelect(tile)}
      data-highlighted={selected}
    >
      {value}
    </Tile_>
  }
  Tile = ReactMemoTyped(Tile)
  
  
  
  const Tile_ = styled.div.attrs(p=>({
    className: classNames(p.className,'rrainuiTile'),
    'data-highlighted': p['data-highlighted'] ? true : undefined
  }))<{
    'data-highlighted'?: boolean|undefined
  }>`
    width: fit-content; height: 40px;
    padding-left: 16px; padding-right: 16px;
    background: #FCFCFC;
    cursor: pointer;
    ${center};
    font: 400 16px/129% 'Futura PT';
    color: black;
    letter-spacing: 0.055em;

    &[data-highlighted]{
      background: #B4EFA6;
    }
  `
  
  
}

