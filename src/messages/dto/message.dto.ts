import { IsInt, IsNotEmpty, IsString } from "class-validator";

export class MsgDto {
    @IsNotEmpty()
    content: string;

    receiverId: number
}