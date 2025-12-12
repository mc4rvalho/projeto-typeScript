import { Product } from "../model/Product";
import { ProductRepository } from "../repository/ProductRepository";
import { colors } from "../util/Colors";
import { Screen } from "../model/Screen";
import { Mouse } from "../model/Mouse";
import { Keyboard } from "../model/Keyboard";

export class ProductController implements ProductRepository {

  private productList: Array<Product> = new Array<Product>();
  public id: number = 0;

  constructor() {

    this.productList.push(new Screen(this.generateId(), "Samsung Odyssey", 1, "G30", "Preto", 1499.90, "24 pol"));
    this.productList.push(new Screen(this.generateId(), "LG UltraGear", 1, "24GN600", "Vermelho/Preto", 1299.00, "27 pol"));
    this.productList.push(new Screen(this.generateId(), "Dell Alienware", 1, "AW2521HF", "Branco", 2800.00, "25 pol"));

    this.productList.push(new Mouse(this.generateId(), "Logitech G Pro", 2, "Superlight", "Branco", 799.90, "25600 DPI"));
    this.productList.push(new Mouse(this.generateId(), "Razer Deathadder", 2, "V3", "Preto", 450.00, "30000 DPI"));
    this.productList.push(new Mouse(this.generateId(), "HyperX Pulsefire", 2, "Haste", "Preto", 199.90, "16000 DPI"));

    this.productList.push(new Keyboard(this.generateId(), "Redragon Kumara", 3, "K552", "Preto", 249.90, "Outemu Blue"));
    this.productList.push(new Keyboard(this.generateId(), "Logitech G915", 3, "TKL", "Branco", 1199.90, "GL Brown"));
    this.productList.push(new Keyboard(this.generateId(), "Corsair K70", 3, "MK.2", "Preto", 899.90, "Cherry MX Red"));
  }

  register(product: Product): void {
    this.productList.push(product);
    console.log(colors.fg.greenstrong, `\nO produto ${product.name} foi cadastrado com sucesso!`, colors.reset);
  }

  listAll(): void {
    for (let product of this.productList) {
      product.view();
    }
  }

  searchById(id: number): void {
    let searchProduct = this.searchInArray(id);

    if (searchProduct !== null) {
      searchProduct.view();
    } else {
      console.log(colors.fg.redstrong, `\nO Produto ID: ${id} não foi encontrado!`, colors.reset);
    }
  }

  update(product: Product): void {
    let searchProduct = this.searchInArray(product.id);

    if (searchProduct != null) {
      this.productList[this.productList.indexOf(searchProduct)] = product;
      console.log(colors.fg.greenstrong, `\nO Produto ID: ${product.id} foi atualizado com sucesso!`, colors.reset);
    } else {
      console.log(colors.fg.redstrong, `\nO Produto ID: ${product.id} não foi encontrado!`, colors.reset);
    }
  }

  delete(id: number): void {
    let searchProduct = this.searchInArray(id);

    if (searchProduct != null) {
      this.productList.splice(this.productList.indexOf(searchProduct), 1);
      console.log(colors.fg.greenstrong, `\nO Produto ID: ${id} foi apagado com sucesso!`, colors.reset);
    } else {
      console.log(colors.fg.redstrong, `\nO Produto ID: ${id} não foi encontrado!`, colors.reset);
    }
  }

  public generateId(): number {
    return ++this.id;
  }

  public searchInArray(id: number): Product | null {
    for (let product of this.productList) {
      if (product.id === id)
        return product;
    }
    return null;
  }
}