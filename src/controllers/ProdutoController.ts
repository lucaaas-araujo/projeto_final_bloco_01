import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";
import { colors } from "../util/Colors";

export class ProdutoController implements ProdutoRepository{

    private listaProdutos = new Array<Produto>();

    cadastrarProduto(produto: Produto): void {
        this.listaProdutos.push(produto);
        console.log(colors.fg.green, "Produto cadastrado com sucesso!", colors.reset)
    }

    listarProdutos(): void {
        if(this.listaProdutos.length == 0){
            console.log(colors.fg.red, "\nNenhum produto cadastrado!\n", colors.reset);
            return;
        }

        for (let produto of this.listaProdutos){
            produto.visualizar();
        }
    }

    buscarProdutos(id: number): void {

        let busca = this.buscarNoArray(id);

        if (busca != null){
            busca.visualizar();
        } else {
            console.log(colors.fg.red,"\nProduto não encontrado!", colors.reset);
        }

    }

    atualizarProdutos(produto: Produto): void {
        let cont: number = 0;
        let encontrado: boolean = false;

        for (let indice of this.listaProdutos) {

            if (indice.id == produto.id) {

                this.listaProdutos[cont] = produto;
                console.log(colors.fg.green, "\nProduto atualizado com sucesso!\n", colors.reset);

                encontrado = true;
                break;
            }
            cont++;
        }

        if (!encontrado){
            console.log(colors.fg.red,"\nProduto não encontrado!\n", colors.reset);
        }
    }

    removerProdutos(id: number): void {

        let cont: number = 0;
        let encontrado: boolean = false;

        for (let produto of this.listaProdutos) {
            if (produto.id == id) {
                this.listaProdutos.splice(cont, 1);
                console.log(colors.fg.green,"Produto removido com sucesso!", colors.reset);
                encontrado = true;
                break;
            }
            cont++;
        }

        if (!encontrado) {
            console.log(colors.fg.red,"ID do Produto informado não foi encontrado!",colors.reset);
        }

    }

    public buscarNoArray(id: number): Produto | null{
        for (let produto of this.listaProdutos){
            if (produto.id === id)
                return produto
        }

        return null;
    }

}