import React, {useRef} from 'react'
import HorizontalScrollbar from "../HorizontalScrollbar/HorizontalScrollbar";
import {useScrollbar} from "../HorizontalScrollbar/useScrollbar";
import ProjectCard, { ProjectInCard } from "../ProjectCard/ProjectCard";
import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import styled from "styled-components";
import {CommonStyled} from "src/styles/styled-common";
import pageElement = CommonStyled.pageElement;
import row = CommonStyled.row;
import hideScrollbar = CommonStyled.hideScrollbar;
import col = CommonStyled.col;


export type ProjectCardListProps = {
  projects: (ProjectInCard & { id: string })[]
}


const ProjectCardList = ({ projects }: ProjectCardListProps) => {
  
  const objectsContainerRef = useRef<HTMLDivElement>(null)
  const objectsContentRef = useRef<HTMLDivElement>(null)
  const { scrollProps, onContainerScroll, setContainerScroll, canScroll } = useScrollbar(objectsContainerRef, objectsContentRef)
  
  
  return <Wrap>
    
    <ListContainer ref={objectsContainerRef} onScroll={onContainerScroll}>
      <ListContent ref={objectsContentRef}>
        { projects.map(it=><ProjectCardWrap key={it.id}>
          <ProjectCard project={it}/>
        </ProjectCardWrap>) }
      </ListContent>
    </ListContainer>
    
    
    { canScroll && <ScrollbarContainer>
      <HScrollbar scrollProps={scrollProps} setContainerScroll={setContainerScroll} />
    </ScrollbarContainer> }
  
  </Wrap>
}
export default ReactMemoTyped(ProjectCardList)



const Wrap = styled.div`
  width: 100%;
  height: fit-content;
  ${col};
  gap: 8px;
`
const ListContainer = styled.div`
  ${pageElement};
  ${row};
  padding: 0;
  overflow: auto;
  z-index:2;
  ${hideScrollbar}
`
const ListContent = styled.div`
  ${row};
  gap: 32px;
  padding: 0 112px;

  @media (max-width: 900px) {
    gap: 8px;
    padding: 0 16px;
  }
`
const ScrollbarContainer = styled.div`
  ${pageElement};
  padding: 0 112px;
`
const HScrollbar = styled(HorizontalScrollbar)`
  background: rgba(0, 0, 0, 0.2);
  height: 10px;

  [id$=thumb-box]{
    padding: 2px 3px;
  }
  [id$=thumb]{
    background: rgba(0,0,0,0.5);
  }
`
const ProjectCardWrap = styled.div`
  width: 402px;
  height: fit-content;
  display: grid;
  place-items: stretch;
`