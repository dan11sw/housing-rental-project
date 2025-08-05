import { IDataURLModel } from '../Image/IImageModel';

/* Информация о проекте */
export interface IProjectModel {
    id?: number
    title: string;
    description: string;
    logo: IDataURLModel[];
    manager: string;
};