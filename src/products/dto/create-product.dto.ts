import { IsNotEmpty, IsNumber, IsString } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
    @ApiProperty({
        name: 'name',
        type: 'string',
        required: true,
        description: 'The name of the product',
        example: 'Laptop Dell XPS 13'
    })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({
        name: 'description',
        type: String,
        required: true,
        description: 'The description of the product',
        example: 'A high-performance laptop with a sleek design'
    })
    @IsNumber()
    @IsNotEmpty()
    price: number;

    @ApiProperty({
        name: 'price',
        type: Number,
        required: true,
        description: 'The price of the product',
        example: 999.99
    })
    @IsNumber()
    @IsNotEmpty()
    stock: number;

}
