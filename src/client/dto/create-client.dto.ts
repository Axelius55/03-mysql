import { Type } from "class-transformer";
import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";
import { Address } from "../entities/address.entity";
import { ApiProperty } from "@nestjs/swagger";
import { AddressDto } from "./address.dto";

export class CreateClientDto {

    @ApiProperty({
        name: 'email',
        type: 'string',
        required: true,
        description: 'The email of the client',
        example: 'hola@gmail.com'
    })
    @IsNotEmpty()
    @IsEmail()
    @IsString()
    email: string

    @ApiProperty({
        name: 'name',
        type: 'string',
        required: true,
        description: 'The name of the client',
        example: 'Juan Perez'
    })
    @IsNotEmpty()
    @IsString()
    @MaxLength(50)
    @MinLength(1)
    name: string;

    @ApiProperty({
        name: 'address',
        type: AddressDto,
        required: false,
        description: 'The address of the client',
        example: {
            country: 'Colombia',
            town: "Medellin",
            street: "calle 123 105-D",
            province: "Antoquia"
        }
    })
    @Type(() => Address)
    @IsOptional()
    address?: Address;
}
