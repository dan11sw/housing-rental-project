import { FC, useEffect, memo } from "react";
import styles from "./ProjectSearchPage.module.css";
import mock from "./mock.data";
import ProjectItem from "src/components/Client/ProjectSearchPage/ProjectItem";
import { useAppDispatch, useAppSelector } from "src/hooks/redux.hook";
import projectSearchAction from "src/store/actions/Project/ProjectSearchAction";
import { useNavigate } from "react-router-dom";
import UserRoute from "src/constants/addresses/routes/user.route";

const ProjectSearchPage: FC<any> = () => {
  const projectSearchSelector = useAppSelector(
    (selector) => selector.projectSearchReducer
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(projectSearchAction.getAllProjects(0));
  }, []);

  const onMoreClick = () => {
    dispatch(
      projectSearchAction.getAllProjects(
        projectSearchSelector.projects?.length,
        10,
        true
      )
    );
  };

  return (
    <>
      {projectSearchSelector.projects?.map((item) => {
        return <ProjectItem key={item.id} project={item} />;
      })}

      <span className={styles.btnMore} onClick={onMoreClick}>
        Показать ещё
      </span>
    </>
  );
};

export default memo(ProjectSearchPage);
