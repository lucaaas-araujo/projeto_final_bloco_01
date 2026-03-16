import { Produto } from "./Produto";

export class Cafe extends Produto {

    private _tipo: string;
    private _graos: boolean;
    private _po: boolean;

    constructor(
        id: number,
        nome: string,
        preco: number,
        tipo: string,
        graos: boolean,
        po: boolean
    ){
        super(id, nome, preco);

        this._tipo = tipo;
        this._graos = graos;
        this._po = po;
    }

    public get tipo(){
        return this._tipo;
    }

    public set tipo(tipo: string){
        this._tipo = tipo;
    }

    public get graos(){
        return this._graos;
    }

    public set graos(graos: boolean){
        this._graos = graos;
    }

    public get po(){
        return this._po;
    }

    public set po(po: boolean){
        this._po = po;
    }

    public visualizar(): void {

        super.visualizar();

        console.log(`Tipo do Café: ${this._tipo}`);
        console.log(`Em grãos: ${this._graos ? "Sim" : "Não"}`);
        console.log(`Em pó: ${this._po ? "Sim" : "Não"}`);

    }

}