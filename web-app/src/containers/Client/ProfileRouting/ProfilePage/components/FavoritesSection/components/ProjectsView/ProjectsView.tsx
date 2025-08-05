import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import styled from "styled-components";
import ProjectCard from "src/components/ProjectCard/ProjectCard";
import React from "react";
import {DateTime} from "src/utils/DateTime";
import {CommonStyled} from "src/styles/styled-common";
import rowWrap = CommonStyled.rowWrap;
import {ProjectCardMockData} from "src/components/ProjectCard/mock-data";


const ProjectsView = () => {
  return <ProjectsView_>
    { ProjectCardMockData.projects
      .map(it=>({ ...it, date: DateTime.from_yyyy_MM_dd(it.date)?.to_dd_MM_yy('.')+'' }))
      .map(it=><ProjectCard key={it.id} project={it}/>) }
  </ProjectsView_>
}
export default ReactMemoTyped(ProjectsView)


let ProjectsView_ = styled.section`
  ${rowWrap};
  flex: 1;
  width: 100%; min-width: 402px;
  @media (max-width: 600px){
    min-width: 200px;
  }
  gap: 64px 36px;
`
ProjectsView_ = ReactMemoTyped(ProjectsView_)