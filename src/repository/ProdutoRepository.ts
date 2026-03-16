import { Produto } from "../model/Produto";

export interface ProdutoRepository{
    
    // CRUD
    cadastrarProduto(produto: Produto): void;
    listarProdutos(): void;
    buscarProdutos(id: number): void
    atualizarProdutos(produto: Produto): void;
    removerProdutos(id: number): void;
}