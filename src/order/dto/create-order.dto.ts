import { Type } from "class-transformer";
import { ArrayNotEmpty, IsArray, IsDate, IsEmail, IsNotEmpty, IsOptional, ValidateNested } from "class-validator";
import { OrderProductDto } from "./order-product.dto";
import { ApiProperty } from "@nestjs/swagger";
import { CreateClientDto } from "src/client/dto/create-client.dto";

export class CreateOrderDto {
    @ApiProperty({
        name: 'createAt',
        type: Date,
        required: false,
        description: 'The creation date of the order',
        example: '2023-10-05T14:48:00.000Z'
    })
    @IsOptional()
    @IsDate()
    @Type(() => Date)
    createAt: Date;

    @ApiProperty({
        name: 'updateAt',
        type: Date,
        required: false,
        description: 'The update date of the order',
        example: '2023-10-06T10:20:00.000Z'
    })
    @IsOptional()
    @IsDate()
    @Type(() => Date)
    updateAt: Date;

    @ApiProperty({
        name: 'confirmAt',
        type: Date,
        required: false,
        description: 'The confirmation date of the order',
        example: '2023-10-07T15:30:00.000Z'
    })
    @IsOptional()
    @IsDate()
    @Type(() => Date)
    confirmAt: Date;

    @ApiProperty({
        name: 'clientEmail',
        type: CreateClientDto,
        required: true,
        description: 'The email of the client who made the order',
    })
    @IsNotEmpty()
    @IsEmail()
    clientEmail:string;

    @ApiProperty({
        name: 'products',
        type: () => [OrderProductDto],
        required: true,
        isArray: true,
        description: 'The products included in the order',
    })
    @IsArray()
    @ArrayNotEmpty()
    @ValidateNested({ each: true })
    @Type(() => OrderProductDto)
    products: OrderProductDto[];

}