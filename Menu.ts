import read = require("readline-sync");
import { colors } from "./src/util/Colors";
import { ProductController } from "./src/controller/ProductController";
import { Mouse } from "./src/model/Mouse";
import { Screen } from "./src/model/Screen";
import { Keyboard } from "./src/model/Keyboard";

export function main() {

  let products = new ProductController();

  let option, id, type, value: number;
  let name, model, color, dpi, inches, keyboardSwitch: string;
  const typeProducts = ['Monitor', 'Mouse', 'Teclado'];

  while (true) {

    console.log(colors.fg.greenstrong, "*****************************************************");
    console.log("                                                     ");
    console.log("                KARVALHUM E-COMMERCE                 ");
    console.log("                                                     ");
    console.log("*****************************************************");
    console.log("                                                     ");
    console.log("            1 - Criar produto                          ");
    console.log("            2 - Listar todos os produtos               ");
    console.log("            3 - Buscar produto por ID                  ");
    console.log("            4 - Atualizar dados do produto             ");
    console.log("            5 - Apagar produto                         ");
    console.log("            9 - Sair                                   ");
    console.log("                                                     ");
    console.log("*****************************************************");
    console.log("                                                     ", colors.reset);

    console.log("Entre com a opção desejada: ");
    option = read.questionInt("");

    if (option == 9) {
      console.log(colors.fg.greenstrong, "\nKarvalhum E-commerce - A sua loja virtual");
      about();
      console.log(colors.reset, "");
      process.exit(0);
    }

    switch (option) {
      case 1:
        console.log(colors.fg.bluestrong, "\n\nCriar Produto\n\n", colors.reset);

        console.log("Digite o nome do produto: ");
        name = read.question("");

        console.log("Digite o tipo do produto: ");
        type = read.keyInSelect(typeProducts, "", { cancel: false }) + 1;

        console.log("Digite o modelo do produto: ");
        model = read.question("");

        console.log("Digite a cor do produto: ");
        color = read.question("");

        console.log("Digite o preço do produto (R$): ");
        value = read.questionFloat("");

        switch (type) {
          case 1:
            console.log("Quantas polegadas tem: ");
            inches = read.question("");
            products.register(
              new Screen(products.generateId(), name, type, model, color, value, inches));
            break;
          case 2:
            console.log("Quantas DPI tem: ");
            dpi = read.question("");
            products.register(
              new Mouse(products.generateId(), name, type, model, color, value, dpi));
            break;
          case 3:
            console.log("Qual o switch: ");
            keyboardSwitch = read.question("");
            products.register(
              new Keyboard(products.generateId(), name, type, model, color, value, keyboardSwitch));
            break;
        }

        keyPress();
        break;

      case 2:
        console.log(colors.fg.bluestrong, "\n\nListar todos os produtos\n\n", colors.reset);
        products.listAll();
        keyPress();
        break;
      case 3:
        console.log(colors.fg.greenstrong, "\n\nBuscar produto por ID\n\n", colors.reset);

        console.log("Digite o ID do Produto: ");
        id = read.questionInt("");
        products.searchById(id);
        keyPress();
        break;
      case 4:
        console.log(colors.fg.greenstrong, "\n\nAtualizar dados do produto\n\n", colors.reset);

        console.log("Digite o ID do Produto: ");
        id = read.questionInt("");

        let product = products.searchInArray(id);

        if (product != null) {
          console.log("Digite o nome do produto: ");
          name = read.question("");

          type = product.type;

          console.log("Digite o modelo do produto: ");
          model = read.question("");

          console.log("Digite a cor do produto: ");
          color = read.question("");

          console.log("Digite o preço do produto (R$): ");
          value = read.questionFloat("");

          switch (type) {
            case 1:
              console.log("Quantas polegadas tem: ");
              inches = read.question("");
              products.update(
                new Screen(id, name, type, model, color, value, inches));
              break;
            case 2:
              console.log("Quantas DPI tem: ");
              dpi = read.question("");
              products.update(
                new Mouse(id, name, type, model, color, value, dpi));
              break;
            case 3:
              console.log("Qual o switch: ");
              keyboardSwitch = read.question("");
              products.update(
                new Keyboard(id, name, type, model, color, value, keyboardSwitch));
              break;
          }
        } else {
          console.log(colors.fg.red, "\nProduto não encontrado!", colors.reset);
        }

        keyPress();
        break;
      case 5:
        console.log(colors.fg.redstrong, "\n\nApagar um produto\n\n", colors.reset);

        console.log("Digite o ID do Produto: ");
        id = read.questionInt("");
        products.delete(id);

        keyPress();
        break;
      default:
        console.log(colors.fg.redstrong, "\nOpção Inválida!\n", colors.reset);

        keyPress();
        break;
    }
  }
}

export function about(): void {
  console.log("\n*****************************************************");
  console.log("Projeto Desenvolvido por: Matheus Carvalho");
  console.log("Generation Brasil - matheusc@genstudents.org");
  console.log("github.com/mc4rvalho");
  console.log("*****************************************************");
}

function keyPress(): void {
  console.log(colors.reset, "");
  console.log("\nPressione enter para continuar...");
  read.prompt();
}

main();