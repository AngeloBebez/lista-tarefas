import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TarefaService } from '../service/tarefa';
import { TelasFormsComponent } from '../telas-forms/telas-forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-tela-tarefa-atualiza',
  standalone: true,
  imports: [TelasFormsComponent, RouterModule],
  templateUrl: './tela-tarefa-atualiza.html'
})
export class TelaTarefaAtualizaComponent implements OnInit {
  tarefa: any;

  constructor(
    private route: ActivatedRoute,
    private tarefaService: TarefaService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.params['id']);
    const tarefaOriginal = this.tarefaService.getTarefaById(id);

    if (!tarefaOriginal) {
      console.error("Tarefa não encontrada!");
      return;
    }

    this.tarefa = { ...tarefaOriginal };

    if (this.tarefa.dataLimite?.includes('/')) {
      const [dia, mes, ano] = this.tarefa.dataLimite.split('/');
      this.tarefa.dataLimite = `${ano}-${mes}-${dia}`;
    }
  }

  atualizarTarefa(tarefaAtualizada: any) {
    if (!this.tarefa) {
      console.error("Tarefa não carregada!");
      return;
    }

    tarefaAtualizada.id = this.tarefa.id;

    this.tarefaService.editarTarefa(tarefaAtualizada);
    this.router.navigate(['/home']);
  }
}
