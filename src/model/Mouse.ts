import { Product } from "./Product";

export class Mouse extends Product {

  private _dpi: string;

  constructor(id: number, name: string, type: number, model: string, color: string, value: number, dpi: string) {
    super(id, name, type, model, color, value);
    this._dpi = dpi;
  }

  public get switch() {
    return this._dpi;
  }

  public set switch(dpi: string) {
    this._dpi = dpi;
  }

  public view(): void {
    
  }
}