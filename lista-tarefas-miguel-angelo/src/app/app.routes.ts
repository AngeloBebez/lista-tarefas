import { Routes } from '@angular/router';
import { TelaHomeComponent } from './tela-home/tela-home';
import { TelaTarefaNovaComponent } from './tela-tarefa-nova/tela-tarefa-nova';
import { TelaTarefaAtualizaComponent } from './tela-tarefa-atualiza/tela-tarefa-atualiza';

export const routes: Routes = [
  { path: '', redirectTo: 'tela-home', pathMatch: 'full' },
  { path: 'tela-home', component: TelaHomeComponent },
  { path: 'tela-tarefa-nova', component: TelaTarefaNovaComponent },
  { path: 'tela-tarefa-atualiza/:id', component: TelaTarefaAtualizaComponent },
  { path: '**', redirectTo: 'tela-home' }
];

