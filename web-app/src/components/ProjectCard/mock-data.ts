
import logoDefault from 'src/resources/images/logo-default.png'
import developerCompanyLogo from 'src/resources/images/developer-company-logo.svg'
import buildingExample1 from 'src/resources/images/examples/building-example-1.webp'
import buildingExample2 from 'src/resources/images/examples/building-example-2.webp'
import buildingExample3 from 'src/resources/images/examples/building-example-3.jpg'
import {ProjectInCard} from "src/components/ProjectCard/ProjectCard";
import {Utils} from "src/utils/utils";
import WithId = Utils.WithId;


export namespace ProjectCardMockData {
  
  export const projects: WithId<ProjectInCard>[] = [
    {
      id: 1+'',
      logo: logoDefault,
      images: [buildingExample1,buildingExample2,buildingExample3],
      name: 'Название проекта',
      address: 'адрес',
      objectsCnt: 1,
      date: '2023-01-10',
    },
    {
      id: 2+'',
      logo: logoDefault,
      images: [buildingExample1,buildingExample2,buildingExample3],
      name: 'Проект 1',
      address: 'Красного Восстания, 22/3 стр',
      objectsCnt: 15,
      date: '2023-01-10',
    },
    {
      id: 3+'',
      logo: developerCompanyLogo,
      images: [buildingExample1,buildingExample2,buildingExample3],
      name: 'Проект 2',
      address: '3 Июля, 1а',
      objectsCnt: 10,
      date: '2023-01-01',
    },
    {
      id: 4+'',
      name: 'Название проекта',
      address: 'адрес',
      objectsCnt: 1,
      date: '2023-01-10',
    },
    {
      id: 5+'',
      name: 'Проект 1',
      address: 'Красного Восстания, 22/3 стр',
      objectsCnt: 15,
      date: '2023-01-10',
    },
    {
      id: 6+'',
      name: 'Проект 2',
      address: '3 Июля, 1а',
      objectsCnt: 10,
      date: '2023-01-01',
    },
  ]
  
}
