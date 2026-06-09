import { IsString, IsNumber, Min, IsArray } from 'class-validator';

export class CreateBookDto {
  @IsString()
  title!: string;

  @IsString()
  isbn!: string;

  @IsString()
  description!: string;

  @IsNumber()
  @Min(0)
  price!: number;

  @IsNumber()
  @Min(0)
  stock!: number;

  @IsString()
  coverImage!: string;

  @IsNumber()
  @Min(1)
  pages!: number;

  @IsString()
  language!: string;

  @IsNumber()
  year!: number;

  @IsString()
  authorId!: string;

  @IsString()
  publisherId!: string;

  @IsArray()
  @IsString({ each: true })
  categories!: string[];
}
