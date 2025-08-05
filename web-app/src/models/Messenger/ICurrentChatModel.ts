export interface ICurrentChatModel {
    user:     IUser;
    messages: IMessage[];
    rooms_uuid: string;
}

export interface IMessage {
    id:        number;
    text:      string;
    created_at: Date;
    updated_at: Date;
    rooms_id:   number;
    users_id:   number;
    u_user:    IUUserID;
}

export interface IUser {
    id:        number;
    uuid:      string;
    email:     string;
    u_users_data: IUUsersData[];
}

export interface IUUsersData {
    data: IUUserData;
}

export interface IUUserData {
    name:       string;
    avatar:     string;
    surname:    string;
    nickname:   string;
    patronymic: string;
}

export interface IUUserID {
    uuid: string;
}