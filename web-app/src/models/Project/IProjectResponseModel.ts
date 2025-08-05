export interface IProjectResponseModel {
  projects?: IProject[];
  count?: number;
}

export interface IProject {
  id: number;
  uuid: string;
  company_uuid: string;
  data: IData | null;
  company_data: ICompanyData | null;
  created_at: string;
  objects: IObject[];
  manager: IManager | null;
}

export interface IManager {
  nickname: string;
  uuid: string;
  email: string;
  name: string;
  surname: string;
  patronymic: string;
  avatar: string;
}

export interface ICompanyData {
  uuid?: string;
  logo: string;
  title: string;
  description: string;
  phone: string;
  link: string;
  email_company: string;
  email_admin: string;
}

export interface IData {
  logo: string;
  title: string;
  description: string;
}

export interface IObject {
  id: number;
  cb_projects_id: number;
  uuid: string;
  title: string;
  link: string;
  pattern: string;
  type: string;
  lat: number;
  lng: number;
  date_delivery: "";
  created_at: string;
  updated_at: string;
  images: IImage[];
  apartments: IApartment[];
  project: IProject | null;
}

export interface IImage {
  id: number;
  filepath: string;
}

export interface IApartment {
  id: number;
  cb_entities_id: number;
  uuid: string;
  title: string;
  description: string;
  price_all: number;
  price_km: number;
  address: string;
  created_at: "";
  updated_at: "";
  images: IApartmentImage[];
  manager: IManager | null;
}

export interface IApartmentImage {
  id: number;
  filepath?: string;
}
