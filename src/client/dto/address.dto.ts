import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class AddressDto {

    @ApiProperty({
        name: 'country',
        type: 'string',
        required: true,
        description: 'The country of the address',
        example: 'Colombia'
    })
    @IsNotEmpty()
    @IsString()
    country: string;

    @ApiProperty({
        name: 'townn',
        type: 'string',
        required: true,
        description: 'The town of the address',
        example: 'Medellin'
    })
    @IsNotEmpty()
    @IsString()
    town: string;

    @ApiProperty({
        name: 'street',
        type: 'string',
        required: true,
        description: 'The street of the address',
        example: 'calle 123 105-D'
    })
    @IsNotEmpty()
    @IsString()
    street: string;

    @ApiProperty({
        name: 'province',
        type: 'string',
        required: true,
        description: 'The province of the address',
        example: 'Antoquia'
    })
    @IsNotEmpty()
    @IsString()
    province: string;

}