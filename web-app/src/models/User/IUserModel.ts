/**
 * Интерфейс для идентификации пользователя по email-адресу
 */
export interface IUserEmailModel {
  email: string;
}

export interface IUserProfile {
  avatar?: string;
  email?: string;
  name?: string;
  nickname?: string;
  patronymic?: string;
  position?: string;
  surname?: string;
}
