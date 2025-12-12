import { Product } from "../model/Product";

export interface ProductRepository {
  searchById(id: number): void;
  listAll(): void;
  register(product: Product): void;
  update(product: Product): void;
  delete(id: number): void;
}