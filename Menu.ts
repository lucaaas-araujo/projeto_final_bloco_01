import readlinesync = require("readline-sync");
import { Produto } from "./src/model/Produto";
import { Energetico } from "./src/model/Energetico";

export function main() {
    
    let opcao: number;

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
                console.log("\n\nCasdastrar Produto\n\n");

                break;
            case 2:
                console.log("\n\nListar Produtos\n\n");

                break;
            case 3:
                console.log("\n\nAtualizar Produtos\n\n");

                break;
            case 4:
                console.log("\n\nDeletar Produtos\n\n");

                break;
            case 5:
                console.log("\n\nBuscar Produtos\n\n");

                break;
            default:
                console.log("\nOpção Inválida!\n");

                break;
        }
    }
}

main();