import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository{

    private listaProdutos = new Array<Produto>();

    cadastrarProduto(produto: Produto): void {
        this.listaProdutos.push(produto);
        console.log("Produto cadastrado com sucesso!")
    }

    listarProdutos(): void {
        if(this.listaProdutos.length == 0){
            console.log("\nNenhum produto cadastrado!\n");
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
            console.log("\nProduto não encontrado!");
        }

    }

    atualizarProdutos(produto: Produto): void {
        let cont: number = 0;
        let encontrado: boolean = false;

        for (let indice of this.listaProdutos) {

            if (indice.id == produto.id) {

                this.listaProdutos[cont] = produto;
                console.log("\nProduto atualizado com sucesso!\n");

                encontrado = true;
                break;
            }
            cont++;
        }

        if (!encontrado){
            console.log("\nProduto não encontrado!\n");
        }
    }

    removerProdutos(id: number): void {

        let cont: number = 0;
        let encontrado: boolean = false;

        for (let produto of this.listaProdutos) {
            if (produto.id == id) {
                this.listaProdutos.splice(cont, 1);
                console.log("Produto removido com sucesso!");
                encontrado = true;
                break;
            }
            cont++;
        }

        if (!encontrado) {
            console.log("ID do Produto informado não foi encontrado!");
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