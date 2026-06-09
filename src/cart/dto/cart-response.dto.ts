class CartItemResponseDto {
  id!: string;
  bookId!: string;
  title!: string;
  coverImage!: string;
  price!: number;
  quantity!: number;
  subtotal!: number;
}

export class CartResponseDto {
  id!: string;
  items!: CartItemResponseDto[];
  totalItems!: number;
  totalPrice!: number;
}
