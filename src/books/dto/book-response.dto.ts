export class BookResponseDto {
  id!: string;
  title!: string;
  isbn!: string;
  description!: string;
  price!: number;
  stock!: number;
  coverImage!: string;
  pages!: number;
  language!: string;
  year!: number;
  author!: { id: string; name: string };
  publisher!: { id: string; name: string };
  categories!: { id: string; name: string }[];
  createdAt!: Date;
}

export class BookDetailResponseDto extends BookResponseDto {
  declare author: { id: string; name: string; biography?: string };
  declare publisher: { id: string; name: string; address?: string };
}
