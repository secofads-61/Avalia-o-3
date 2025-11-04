import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  [x: string]: any;
  obterProdutos() {
    return this['http'].get('http://localhost:3000/produtos');
  }
  deletarProduto(id: number) {
    throw new Error('Method not implemented.');
  }

  constructor() { }
}
