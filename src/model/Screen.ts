import { Product } from "./Product";

export class Screen extends Product {

  private _inches: string;

  constructor(id: number, name: string, type: number, model: string, color: string, value: number, inches: string) {
    super(id, name, type, model, color, value);
    this._inches = inches;
  }

  public get inches(): string {
    return this._inches;
  }

  public set inches(inches: string) {
    this._inches = inches;
  }

  public view(): void {
    super.view();
    console.log(`Polegadas: ${this._inches}`);
  }
}