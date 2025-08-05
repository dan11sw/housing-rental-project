import {ReactUtils} from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import css from './NavMenu.module.scss'
import {NavLink} from "react-router-dom";
import {SimpleSvgIcons} from "src/components/icons/SimpleSvgIcons";
import HomeIc = SimpleSvgIcons.HomeIc;
import ProfileIc = SimpleSvgIcons.ProfileIc;
import HeartIc = SimpleSvgIcons.HeartIc;
import PencilWriteIc = SimpleSvgIcons.PencilWriteIc;
import RingingBellIc = SimpleSvgIcons.RingingBellIc;
import DoubleCheckmarkIc = SimpleSvgIcons.DoubleCheckmarkIc;
import React from "react";
import {RootRoutes} from 'src/constants/addresses/routes/main.route';



const NavMenu = () => {
  return <nav className={css.navMenu}>
  
    <NavLink to={RootRoutes.profile.userId.main.path}>
      <div className={css.navListItem}>
        <HomeIc size={24} color='#171717'/>
        <div className={css.navTitle}>Главная</div>
      </div>
    </NavLink>
  
    <NavLink to={RootRoutes.profile.userId.profile.path}>
      <div className={css.navListItem}>
        <ProfileIc size={24} color='#171717'/>
        <div className={css.navTitle}>Профиль</div>
      </div>
    </NavLink>
  
    <NavLink to={RootRoutes.profile.userId.favorites.path}>
      <div className={css.navListItem}>
        <HeartIc size={24} color='#171717'/>
        <div className={css.navTitle}>Избранное</div>
      </div>
    </NavLink>
  
    <NavLink to={RootRoutes.profile.userId.messages.path}>
      <div className={css.navListItem}>
        <PencilWriteIc style={{ width: 24, height: 22 }} color='#171717'/>
        <div className={css.navTitle}>Сообщения</div>
      </div>
    </NavLink>
  
    <NavLink to={RootRoutes.profile.userId.notifications.path}>
      <div className={css.navListItem}>
        <RingingBellIc style={{ width: 24, height: 25 }} color='#171717'/>
        <div className={css.navTitle}>Уведомления</div>
      </div>
    </NavLink>
  
    <NavLink to={RootRoutes.profile.userId.mortgage.path}>
      <div className={css.navListItem}>
        <DoubleCheckmarkIc style={{ width: 24, height: 12 }} color='#171717'/>
        <div className={css.navTitle}>Доступные ипотеки</div>
      </div>
    </NavLink>
    
    <div className={css.exit}>Выход</div>
    
  </nav>
}
export default ReactMemoTyped(NavMenu)