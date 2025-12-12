export abstract class Product {
  private _id: number;
  private _name: string;
  private _type: number;
  private _model: string;
  private _color: string;
  private _value: number;

  constructor(id: number, name: string, type: number, model: string, color: string, value: number) {
    this._id = id;
    this._name = name;
    this._type = type;
    this._model = model;
    this._color = color;
    this._value = value;
  }

  public get id() {
    return this._id;
  }

  public set id(id: number) {
    this._id = id;
  }

  public get name() {
    return this._name;
  }

  public set name(name: string) {
    this._name = name;
  }

  public get type() {
    return this._type;
  }

  public set type(type: number) {
    this._type = type;
  }

  public get model() {
    return this._model;
  }

  public set model(model: string) {
    this._model = model;
  }

  public get color() {
    return this._color;
  }

  public set color(color: string) {
    this._color = color;
  }

  public get value() {
    return this._value;
  }

  public set value(value: number) {
    this._value = value;
  }

  public promotions(percentage: number): string {
    let discount = (this._value * percentage) / 100;
    let newValue = this._value - discount;

    this._value = newValue

    return `\nDesconto de ${percentage}% aplicado. Economia de: R$ ${discount.toFixed(2)}`;

  }

  public view(): void {
    let type: string = "";

    switch (this._type) {
      case 1:
        type = "Monitor";
        break;
      case 2:
        type = "Mouse";
        break;
      case 3:
        type = "Teclado";
        break;
    }

    console.log(`\n\n*****************************************************`);
    console.log("Dados do Produto:");
    console.log("*****************************************************");
    console.log(`ID: ${this._id}`);
    console.log(`Produto: ${this._name}`);
    console.log(`Tipo: ${type}`);
    console.log(`Modelo: ${this.model}`);
    console.log(`Cor: ${this._color}`);
    console.log(`Preço: R$ ${this._value.toFixed(2)}`);
  }
}