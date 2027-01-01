import { RecordStatus } from "../../enums/record-status";

export class UserRole {
  userRoleId: string;
  tenantId: string = 'tenantId';
  roleId: string;
  userId: string;
  rolename: string;
  username: string;
  deskripsi: string;
  recordStatus: string = RecordStatus.Active;
}