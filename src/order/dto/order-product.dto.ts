import { ApiProperty } from "@nestjs/swagger";
import { IsUUID } from "class-validator";

export class OrderProductDto {
  @ApiProperty({
    name: 'productId',
    type: 'string',
    required: true,
    description: 'The unique identifier of the product',
    example: '550e8400-e29b-41d4-a716-446655440000'
  })
  @IsUUID()
  productId: string;

//   @IsInt()
//   @Min(1)
//   quantity: number;
}