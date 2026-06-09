import {
  IsArray,
  IsString,
  IsNumber,
  Min,
  ArrayMinSize,
} from 'class-validator';

class OrderItemDto {
  @IsString()
  bookId!: string;

  @IsNumber()
  @Min(1)
  quantity!: number;
}

export class CreateOrderDto {
  @IsArray()
  @ArrayMinSize(1)
  items!: OrderItemDto[];
}
