import React, { FC, useEffect } from "react";
import styles from "./ProjectItem.module.css";
import GallerySection from "./GallerySection";
import InfoSection from "./InfoSection";
import BuilderSection from "./BuilderSection";
import { IImage, IProject } from "src/models/Project/IProjectResponseModel";
import { useNavigate } from "react-router-dom";
import UserRoute from "src/constants/addresses/routes/user.route";

export interface IProjectItemProps {
  project: IProject;
}

/**
 * Компонент для отображения элемента результата поиска по проектам
 * @returns {React.FC<any>} Функциональный компонент
 */
const ProjectItem: FC<IProjectItemProps> = ({ project }) => {
  const navigate = useNavigate();

  const onProjectNavigate = (uuid) => {
    window.scrollTo(0, 0);
    navigate(`${UserRoute.ProjectInfo}/${uuid}`);
  };

  const onBuilderNavigate = (uuid) => {
    window.scrollTo(0, 0);
    navigate(`${UserRoute.BuilderInfo}/${uuid}`)
  }

  return (
    <>
      <div className={styles.container}>
        {project.data && project.objects && project.objects && (
          <GallerySection
            image={project.data.logo as string}
            images={(project.objects.length > 0)? project.objects[0].images as IImage[] : []}
          />
        )}
        <InfoSection data={project.data} />
        <BuilderSection
          data={project.company_data}
          date_delivery={project.created_at}
          onProjectNavigate={() => {
            onProjectNavigate(project.uuid);
          }}
          onBuilderNavigate={() => {
            onBuilderNavigate(project.company_uuid);
          }}
        />
      </div>
    </>
  );
};

export default React.memo(ProjectItem);
