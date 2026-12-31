import { RecordStatus } from "../enums/record-status";

export class BaseModel {
    version: number;
    createdTime: Date;
    modifiedTime: Date;
    createdBy: string;
    modifiedBy: string;
    recordStatus: string = RecordStatus.Active;
    deskripsi: string;
    deskripsiV2: string;
    isSelected: boolean = false;
}