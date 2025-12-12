import read = require("readline-sync");
import { colors } from "./src/util/Colors";
import { Mouse } from "./src/model/Mouse";

export function main() {

  let option, id, type, value: number;
  let name, color, dpi, inches, keyboardSwitch: string;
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
    console.log("            3 - Buscar produto por ID              ");
    console.log("            4 - Atualizar dados do produto             ");
    console.log("            5 - Apagar produto                         ");
    console.log("            9 - Sair                                 ");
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

        console.log();
        value = read.questionFloat("");

        break;
      case 2:
        console.log(colors.fg.bluestrong, "\n\nListar todos os produtos\n\n", colors.reset);

        break;
      case 3:
        console.log(colors.fg.greenstrong, "\n\nBuscar produto por ID\n\n", colors.reset);

        break;
      case 4:
        console.log(colors.fg.greenstrong, "\n\nAtualizar dados do produto\n\n", colors.reset);

        break;
      case 5:
        console.log(colors.fg.redstrong, "\n\nApagar um produto\n\n", colors.reset);

        break;
      default:
        console.log(colors.fg.redstrong, "\nOpção Inválida!\n", colors.reset);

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