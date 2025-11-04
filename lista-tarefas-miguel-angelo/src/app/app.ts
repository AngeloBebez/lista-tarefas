import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header';
import { TelaTarefaAtualizaComponent } from './tela-tarefa-atualiza/tela-tarefa-atualiza';
import { TelaTarefaNovaComponent } from './tela-tarefa-nova/tela-tarefa-nova';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,HeaderComponent, TelaTarefaAtualizaComponent, TelaTarefaNovaComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
