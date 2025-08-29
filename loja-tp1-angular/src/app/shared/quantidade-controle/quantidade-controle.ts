import { Component, model } from '@angular/core';

@Component({
  selector: 'app-quantidade-controle',
  imports: [],
  templateUrl: './quantidade-controle.html',
  styleUrl: './quantidade-controle.css'
})
export class QuantidadeControle {

  //input --> [none]
  //output --> (none)
  //model --> [(contador)]
  contador = model<number>(1);

  decrementar(){
    this.contador.set(Math.max(1, this.contador() -1));
    //this.contador.update(v => Math.max(1, v-1)); não permite que seja menor que um 
  }

  incrementar(){
    this.contador.update(valor => valor+1);
  }
}
