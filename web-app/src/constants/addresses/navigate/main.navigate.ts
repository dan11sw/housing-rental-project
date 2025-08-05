/* Константы */
import BuilderAdminRoute from "../routes/builder.admin.route";
import MainRoute from "../routes/main.route";

export const MainNavigate = [
  {
    code: 'main',
    title: 'Главная',
    url: MainRoute.home_page,
  },
  {
    code: 'search',
    title: 'Поиск',
    url: MainRoute.project_search,
  },
  {
    code: 'builders',
    title: 'Застройщики',
    url: MainRoute.builder_search,
  },
  {
    code: 'contactUs',
    title: 'Связь с нами',
    url: MainRoute.plug_page,
  },
];