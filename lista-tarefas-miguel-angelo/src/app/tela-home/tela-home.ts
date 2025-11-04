import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TarefaService, Tarefa } from '../service/tarefa';

@Component({
  selector: 'app-tela-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tela-home.html',
  styleUrls: ['./tela-home.css']
})
export class TelaHomeComponent implements OnInit {
  tarefas: Tarefa[] = [];
  dataAtual = new Date();

  constructor(
    private tarefaService: TarefaService,
    private router: Router
  ) {}

  ngOnInit() {
    this.tarefas = this.tarefaService.listarTarefas();
  }

  adicionarTarefa() {
    this.router.navigate(['/tela-tarefa-nova']);
  }
  editarTarefa(index: number) {
    this.router.navigate(['/tela-tarefa-atualiza', index]);
  }

  deletarTarefa(index: number) {
    this.tarefaService.deletarTarefa(index);
    this.tarefas = this.tarefaService.listarTarefas();
  }
}
