import { Component, signal} from '@angular/core';
import { Header } from './core/header/header';
import { Footer } from "./core/footer/footer";
import { Banner } from "./core/banner/banner";
import { Produto } from './model/produto';
import { CardProduto } from "./features/produtos/card-produto/card-produto";
import { ListaProdutos } from "./features/produtos/lista-produtos/lista-produtos";


@Component({
  selector: 'app-root',
  imports: [Header, Footer, Banner, CardProduto, ListaProdutos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  prod: Produto = {
    id: 1,
    nome: 'Produto 1',
    descricao: 'Desc. Prod1',
    preco: 179.90
  }

  sobre? : string;

  qtd = signal(1);
  
  receberSobre(texto: string){
    this.sobre = texto;
  }

}
