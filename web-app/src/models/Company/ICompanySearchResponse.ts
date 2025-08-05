export interface ICompanySearchResponse {
    companies: ICompanyModel[];
    count:     number;
}

export interface ICompanyModel {
    id:            number;
    uuid:          string;
    data:          IDataCompany;
    created_at:    Date;
    updated_at:    Date;
    users_id:      number;
    count_objects: number;
}

export interface IDataCompany {
    logo:         string;
    title:        string;
    description:  string;
    phone:        string;
    link:         string;
    email_company: string;
    email_admin:   string;
}