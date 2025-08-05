/* Библиотеки */
import React from 'react';
import { Avatar } from '@mui/material';

/* Ресурсы */
import company_logo from 'src/resources/images/company_logo.svg';

/* Стили */
import styles from './ProjectInfo.module.scss';

const ProjectInfo = ({
    logo = company_logo,
    company = '',
    title = '',
    description = ''}) => {

    return (
        <div className={styles["wrapper"]}>
            <div className={styles['flex-container']}>
                <div className={styles['flex-item']}>
                    <Avatar
                        sx={{
                            width: '4.688em',
                            height: '4.688em',
                            border: '1px',
                            borderColor: 'black'
                        }}
                        src={logo}
                    />
                    <div className={styles['flex-subitem']}>
                        <span className={styles['text-project-title']}>{title}</span>
                        <span className={styles['text-project-contact__header']}>{company}</span>
                    </div>
                </div>
                <div className={styles['flex-item']}>
                    <span className='span__text__black '>
                        {description}
                    </span>
                </div>
            </div>
        </div>
    )
}

export default React.memo(ProjectInfo);