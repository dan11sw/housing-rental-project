import React, {useEffect, useState} from "react";
import styled from "styled-components";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import {CommonStyled} from "src/styles/styled-common";
import abs = CommonStyled.abs;
import center = CommonStyled.center;
import row = CommonStyled.row;
import col = CommonStyled.col;
import {Link} from "react-router-dom";
import {RootRoutes} from 'src/constants/addresses/routes/main.route';



export namespace FlatsTable {
  
  export type Floor = {
    number: number
    firstFlatNumber: number
    lastFlatNumber: number
  }
  export type Flat = {
    number: number
    floor: number
    state: 'free'|'promotions'|'reserve'|'sold'|'na'
    id: string
  }
  
  
  
  export const flatColors: { [State in Flat['state']]: { bgc: string, text: string } } = {
    free: { // свободные квартиры
      bgc: '#BB2649',
      text: 'black',
    },
    promotions: { // акции
      bgc: '#BB7F26',
      text: 'black',
    },
    reserve: { // резерв
      bgc: '#A6E2EF',
      text: 'black',
    },
    sold: { // проданные
      bgc: '#FCFCFC',
      text: 'black',
    },
    na: { // not available - какое-то неизвестное сосотояние, если пригодится
      bgc: '#e9e9e9',
      text: '#999999',
    },
  }
  
  
  export type FlatsTableProps = {
    floors: Floor[]
    flats: Flat[]
  }
  export const FlatsTable = React.forwardRef<HTMLDivElement, FlatsTableProps & JSX.IntrinsicElements['div']>((
    { floors, flats, ...props },
    forwardedRef
  ) => {
    return <Floors {...props} ref={forwardedRef}>
      { floors.map(f=>
        <FloorContainer key={f.number}>
          <FloorLabel><big>{f.number}</big>этаж</FloorLabel>
          <FloorFlats floor={f} flats={flats}/>
        </FloorContainer>
      ) }
    </Floors>
  })
  
  
  
  type FloorsProps = {
    floor: Floor
    flats: Flat[]
  }
  let FloorFlats = (props: FloorsProps) => {
    // отображаемые квартиры
    const [flats, setFlats] = useState(undefined as Flat[] | undefined)
    useEffect(()=>{
      const floorFlats = props.flats.filter(it=>it.floor===props.floor.number)
      const flats: Flat[] = []
      for (let i = props.floor.firstFlatNumber; i <= props.floor.lastFlatNumber; i++) {
        let flat = floorFlats.find(it=>it.number===i)
        flat ??= { number: i, floor: props.floor.number, state: 'na', id: '' }
        flats.push(flat)
        setFlats(flats)
      }
    },[props.floor,props.flats])
    
    
    
    return <Flats>
      { flats?.map(it=>{
        return <Link to={RootRoutes.apartment.apartmentIdWith(it.id).fullPath()}>
          <FlatElem key={it.id} flatState={it.state}>{it.number}</FlatElem>
        </Link>
      }) }
    </Flats>
  }
  FloorFlats = ReactMemoTyped(FloorFlats)
  
  
  
  let Floors = styled.div`
    align-self: stretch;
    ${col};
  
    position: relative;
    &::before{
      content:'';
      ${abs};
      pointer-events: none;
      border: 1px solid #424041;
    }
    padding: 1px 0 0 1px;
  `
  Floors = ReactMemoTyped(Floors)
  
  let FloorContainer = styled.div`
    ${row};
  
    position: relative;
    &::before{
      content:'';
      ${abs};
      pointer-events: none;
      border: 1px solid #424041;
    }
    margin: -1px 0 0 -1px;
    padding: 1px 0 0 1px;
  `
  FloorContainer = ReactMemoTyped(FloorContainer)
  
  
  let FloorLabel = styled.div`
    display: grid;
    place-content: center;
    align-items: center;
    grid-auto-flow: column;
    background: #F8F8F8;
    box-sizing: content-box;
    min-height: 48px;
    width: 95px;
    font: 400 16px var(--font-family-text);
    letter-spacing: 0.055em;
    color: #DCDCDC;
    big {
      line-height: 48px;
      font-weight: 900;
      font-size: 48px;
    }
  
    position: relative;
    &::before{
      content:'';
      ${abs};
      pointer-events: none;
      border: 1px solid #424041;
    }
    margin: -1px 0 0 -1px;
  `
  FloorLabel = ReactMemoTyped(FloorLabel)
  
  
  let Flats = styled.div`
    display: grid;
    grid-template-columns: repeat(5, auto);
    grid-auto-rows: auto;
    place-items: stretch;
  
    position: relative;
    &::before{
      content:'';
      ${abs};
      pointer-events: none;
      border: 1px solid #424041;
    }
    padding: 1px 0 0 1px;
    margin: -1px 0 0 -1px;
  `
  Flats = ReactMemoTyped(Flats)
  
  let FlatElem = styled.div<{ flatState: Flat['state'] }>`
    width: 48px;
    height: 50px;
    ${center};
    font: 500 18px var(--font-family-text);
    letter-spacing: 0.05em;
    color: black;
    cursor: pointer;
  
    position: relative;
    &::before{
      content:'';
      ${abs};
      pointer-events: none;
      border: 1px solid #424041;
    }
    margin: -1px 0 0 -1px;
  
    ${p=>`
      background: ${flatColors[p.flatState].bgc};
      color: ${flatColors[p.flatState].text};
    `}
  `
  FlatElem = ReactMemoTyped(FlatElem)
  
}