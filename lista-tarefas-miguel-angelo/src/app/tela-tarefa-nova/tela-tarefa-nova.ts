import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TarefaService } from '../service/tarefa';
import { TelasFormsComponent } from '../telas-forms/telas-forms';

@Component({
  selector: 'app-tela-tarefa-nova',
  standalone: true,
  imports: [CommonModule, FormsModule, TelasFormsComponent],
  templateUrl: './tela-tarefa-nova.html',
  styleUrls: ['./tela-tarefa-nova.css']
})
export class TelaTarefaNovaComponent {

  constructor(
    private tarefaService: TarefaService,
    private router: Router
  ) {}

  tarefaNova = {
    nome: '',
    prioridade: 'Média',
    dataLimite: '',
    categoria: ''
  };

  categorias = ['Doméstico', 'Pessoal', 'Trabalho'];

  selecionarCategoria(cat: string) {
    this.tarefaNova.categoria = cat;
  }

  salvarTarefa(tarefa: any) {
    this.tarefaService.adicionarTarefa(tarefa);
    this.router.navigate(['/home']);
  }
}
