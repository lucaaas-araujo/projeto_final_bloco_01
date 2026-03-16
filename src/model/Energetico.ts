import { Produto } from "./Produto";

export class Energetico extends Produto{

    private _sabor: string;
    private _ml: number;

    constructor (id: number, nome: string, preco: number, sabor: string, ml: number){
        super(id, nome, preco);
        this._sabor = sabor;
        this._ml = ml;
    }

    public get sabor(){
        return this._sabor;
    }

    public set sabor(sabor: string){
        this._sabor = sabor
    }

    public get ml(){
        return this._ml;
    }

    public set ml(ml: number){
        this._ml = ml
    }

    public visualizar(): void {
        super.visualizar();
        console.log(`Sabor: ${this._sabor}`);
        console.log(`Quantidade(ml): ${this._ml}ml`);
    }
}