import { Utils } from 'src/utils/utils';
import Values = Utils.Values;

export const UserRoleValue = {
  super_admin: "super_admin",
  admin: "admin",
  manager: "manager",
  builder_admin: "builder_admin",
  builder_manager: "builder_manager",
  client: "client"
} as const
export type UserRole = Values<typeof UserRoleValue>