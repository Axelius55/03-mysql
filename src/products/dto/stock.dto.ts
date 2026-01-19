import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, Max, Min } from "class-validator";

export class StockDto {

    @ApiProperty({
        name: 'stock',
        type: Number,
        required: true,
        description: 'The stock quantity of the product',
        example: 100
    })
    @IsNotEmpty()
    @IsNumber()
    @Min(0)
    @Max(1000)
    stock: number;

}