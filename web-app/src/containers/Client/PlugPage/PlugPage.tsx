import { FC, memo } from "react";
import styles from "./PlugPage.module.css";
import GppMaybeIcon from '@mui/icons-material/GppMaybe';

const PlugPage: FC<any> = () => {
  return (
    <>
        <div className={styles.container}>
            <h1>Данная страница находится в разработке</h1>
            <GppMaybeIcon sx={{ fontSize: 60 }}/>
        </div>
    </>
  );
};

export default memo(PlugPage);
