import { IsString, IsNumber, Min } from 'class-validator';

export class AddCartItemDto {
  @IsString()
  bookId!: string;

  @IsNumber()
  @Min(1)
  quantity!: number;
}
