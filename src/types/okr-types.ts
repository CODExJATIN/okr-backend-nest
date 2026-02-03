export interface KeyResult{
    objective: string;
    measure : string;
    id : string;
}
export interface OkrTypeDto {
    objective: string;
    id:string;
    keyResult : KeyResult[];
}