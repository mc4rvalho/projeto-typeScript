import { Product } from "./Product";

export class Keyboard extends Product {
  
  private _keyboardSwitch: string;

  constructor(id: number, name: string, type: number, model: string, color: string, value: number, keyboardSwitch: string) {
    super(id, name, type, model, color, value);
    this._keyboardSwitch = keyboardSwitch;
  }

  public get keyboardSwitch() {
    return this._keyboardSwitch = this.keyboardSwitch;
  }

  public set keyboardSwitch(keyboardSwitch: string) {
    this._keyboardSwitch = this.keyboardSwitch;
  }

  public view(): void {
    super.view();
    console.log(`Switch do Teclado: ${this._keyboardSwitch}`);
  }
}