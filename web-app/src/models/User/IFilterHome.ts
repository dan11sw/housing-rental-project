export interface IFilterHome {
    objects: IObject[];
}

export interface IObject {
    id:             number;
    cb_projects_id: number;
    uuid:           string;
    title:          string;
    link:           string;
    pattern:        string;
    type:           string;
    lat:            number;
    lng:            number;
    date_delivery:  string;
    created_at:     string;
    updated_at:     string;
    avg_price:      number;
    count_apartments: number;
    images:         IImage[];
}

export interface IImage {
    id:       number;
    filepath: string;
}

export interface IFilterHomeRequest {
    title_company: string;
    type_structure: string;
    min_price: number;
    max_price: number;
}