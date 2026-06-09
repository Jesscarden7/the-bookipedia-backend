class OrderItemResponseDto {
  id!: string;
  bookId!: string;
  title!: string;
  price!: number;
  quantity!: number;
  subtotal!: number;
}

export class OrderResponseDto {
  id!: string;
  userId!: string;
  items!: OrderItemResponseDto[];
  total!: number;
  status!: string;
  createdAt!: Date;
}
