import { Product } from "./Product";

export class Mouse extends Product {

  private _dpi: string;

  constructor(id: number, name: string, type: number, model: string, color: string, value: number, dpi: string) {
    super(id, name, type, model, color, value);
    this._dpi = dpi;
  }

  public get dpi() {
    return this._dpi;
  }

  public set dpi(dpi: string) {
    this._dpi = dpi;
  }

  public view(): void {
    super.view();
    console.log(`DPI: ${this._dpi}`);
  }
}