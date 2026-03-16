import readlinesync = require("readline-sync");
import { Produto } from "./src/model/Produto";
import { Energetico } from "./src/model/Energetico";
import { ProdutoController } from "./src/controllers/ProdutoController";

export function main() {
    
    let opcao: number;

    const produtoController = new ProdutoController();


    const energetico: Energetico = new Energetico(1, "Monster", 10, "Mango loko", 473);
    energetico.visualizar();


    while (true){
        console.log("*****************************************************");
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
        console.log("                                                     ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 0){
            console.log("************************************************************");
            console.log("\n DEV CANSADO.COM - Aquela energia que todo Dev precisa! \n");
            console.log("************************************************************");
            process.exit(0);
        }

        switch (opcao){
            case 1:
                console.log("\n\nLojinha Dev Cansado\n\n");

                console.log("1 - Comprar Energético \n2 - Comprar Outro Item");
                let opcaoCompra = readlinesync.questionInt("Digite a opcao desejada: ");

                if(opcaoCompra == 1){

                    let id = readlinesync.questionInt("Digite o ID:");
                    let nome = readlinesync.question("Digite o nome do Produto: ");
                    let preco = readlinesync.questionFloat("Digite o valor do Produto: R$ ");
                    let sabor = readlinesync.question("Informe o sabor do Energetico: ");
                    let ml = readlinesync.questionInt("Informe o tamanho (ml): ");

                    let produto = new Energetico(id, nome, preco, sabor, ml);
                    
                    produtoController.cadastrarProduto(produto)

                }else if(opcaoCompra == 2){
                    console.log("Em implementação...")
                }else{
                    console.log("Tipo inválido!")
                    break;
                }
                keyPress()
                break;

               
            case 2:
                console.log("\n\nListar Produtos\n\n");
                
                produtoController.listarProdutos();
                keyPress()
                break;
            case 3:
                console.log("\n\nAtualizar Produtos\n\n");

                let idAtualizar = readlinesync.questionInt("Digite o ID do produto: ");
                let nomeAtualizar = readlinesync.question("Digite o novo nome: ");
                let precoAtualizar = readlinesync.questionFloat("Digite o novo preco: ");
                let saborAtualizar = readlinesync.question("Novo sabor: ");
                let mlAtualizar = readlinesync.questionInt("Novo tamanho (ml): ");

                let produtoAtualizado = new Energetico(
                    idAtualizar,
                    nomeAtualizar,
                    precoAtualizar,
                    saborAtualizar,
                    mlAtualizar
                );

                produtoController.atualizarProdutos(produtoAtualizado);
                keyPress()
                break;
            case 4:
                console.log("\n\nDeletar Produtos\n\n");

                let idRemover = readlinesync.questionInt("Digite o ID do produto a ser removido: ");

                produtoController.removerProdutos(idRemover)
                keyPress()
                break;
            case 5:
                console.log("\n\nBuscar Produtos\n\n");

                let idBuscar = readlinesync.questionInt("Digite o ID do produto: ");

                produtoController.buscarProdutos(idBuscar);
                keyPress()
                break;
            default:
                console.log("\nOpção Inválida!\n");
                keyPress()
                break;
        }
    }
}

function keyPress(): void {
    console.log("\n Pressione enter para continuar...");
    readlinesync.prompt()
}


main();