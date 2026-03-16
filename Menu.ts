import readlinesync = require("readline-sync");
import { Produto } from "./src/model/Produto";
import { Energetico } from "./src/model/Energetico";
import { ProdutoController } from "./src/controllers/ProdutoController";
import { colors } from "./src/util/Colors";
import { Cafe } from "./src/model/Cafe";

export function main() {
    
    let opcao: number;

    const produtoController = new ProdutoController();


    while (true){
        console.log(colors.fg.yellowstrong, "*****************************************************");
        console.log("                                                     ");
        console.log("                DEV CANSADO.COM                      ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar Produto                    ");
        console.log("            2 - Listar Produtos                      ");
        console.log("            3 - Atualizar Produto                    ");
        console.log("            4 - Deletar Produto                      ");
        console.log("            5 - Buscar Produto                       ");
        console.log("            0 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ",colors.reset);

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 0){
            console.log(colors.fg.blue, "************************************************************");
            console.log("\n DEV CANSADO.COM - Aquela energia que todo Dev precisa! \n");
            console.log("************************************************************");
            console.log(colors.reset, "");
            process.exit(0);
        }

        switch (opcao){
            case 1:
                console.log(colors.fg.whitestrong, "\n\nLojinha Dev Cansado\n\n", colors.reset);

                console.log("1 - Comprar Energético \n2 - Café");
                let opcaoCompra = readlinesync.questionInt("Digite a opcao desejada: ");

                let id = readlinesync.questionInt("Digite o ID:");
                let nome = readlinesync.question("Digite o nome do Produto: ");
                let preco = readlinesync.questionFloat("Digite o valor do Produto: R$ ");

                let produto: Produto;

                if(opcaoCompra == 1){

                    let sabor = readlinesync.question("Informe o sabor do Energetico: ");
                    let ml = readlinesync.questionInt("Informe o tamanho (ml): ");

                    produto = new Energetico(id, nome, preco, sabor, ml);

                }else if(opcaoCompra == 2){
                    
                    let tipo = readlinesync.question("Tipo do café (tradicional, especial, gourmet): ");

                    let graos = readlinesync.question("É em grãos? (s/n): ") == "s";
                    let po = readlinesync.question("É em pó? (s/n): ") == "s";

                    produto = new Cafe(id, nome, preco, tipo, graos, po);
                }else{
                    console.log("Tipo inválido!");
                    break;
                }

                produtoController.cadastrarProduto(produto)
                keyPress()
                break;

               
            case 2:
                console.log(colors.fg.whitestrong, "\n\nListar Produtos\n\n", colors.reset);
                
                produtoController.listarProdutos();
                keyPress()
                break;
            case 3:
                console.log(colors.fg.whitestrong, "\n\nAtualizar Produtos\n\n", colors.reset);

                let idAtualizar = readlinesync.questionInt("Digite o ID do produto: ");

                console.log("1 - Energético");
                console.log("2 - Café");

                let tipoAtualizar = readlinesync.questionInt("Tipo do produto: ");

                let nomeAtualizar = readlinesync.question("Digite o novo nome: ");
                let precoAtualizar = readlinesync.questionFloat("Digite o novo preço: ");

                let produtoAtualizado: Produto;

                if(tipoAtualizar == 1){

                    let saborAtualizar = readlinesync.question("Novo sabor: ");
                    let mlAtualizar = readlinesync.questionInt("Novo tamanho (ml): ");

                    produtoAtualizado = new Energetico(
                        idAtualizar,
                        nomeAtualizar,
                        precoAtualizar,
                        saborAtualizar,
                        mlAtualizar
                    );

                }else if(tipoAtualizar == 2){

                    let tipoCafe = readlinesync.question("Tipo do café: ");

                    let graos = readlinesync.question("É em grãos? (s/n): ") == "s";
                    let po = readlinesync.question("É em pó? (s/n): ") == "s";

                    produtoAtualizado = new Cafe(
                        idAtualizar,
                        nomeAtualizar,
                        precoAtualizar,
                        tipoCafe,
                        graos,
                        po
                    );

                }else{

                    console.log(colors.fg.red, "Tipo inválido!", colors.reset);
                    break;

                }

                produtoController.atualizarProdutos(produtoAtualizado);

                keyPress();
                break;
            case 4:
                console.log(colors.fg.whitestrong, "\n\nDeletar Produtos\n\n", colors.reset);

                let idRemover = readlinesync.questionInt("Digite o ID do produto a ser removido: ");

                produtoController.removerProdutos(idRemover)
                keyPress()
                break;
            case 5:
                console.log(colors.fg.whitestrong, "\n\nBuscar Produtos\n\n", colors.reset);

                let idBuscar = readlinesync.questionInt("Digite o ID do produto: ");

                produtoController.buscarProdutos(idBuscar);
                keyPress()
                break;
            default:
                console.log(colors.fg.whitestrong, "\nOpção Inválida!\n", colors.reset);
                keyPress()
                break;
        }
    }
}

function keyPress(): void {
    console.log(colors.reset, "")
    console.log("\n Pressione enter para continuar...");
    readlinesync.prompt()
}


main();