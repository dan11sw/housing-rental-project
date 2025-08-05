export interface ICompanyGetResponse {
    uuid:      string;
    data:      IDataGetResponse | null;
    created_at: string;
    updated_at: string;
}

export interface IDataGetResponse {
    logo:         string;
    title:        string;
    description:  string;
    phone:        string;
    link:         string;
    email_company: string;
    email_admin:   string;
}