import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-telas-forms',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './telas-forms.html',
  styleUrls: ['./telas-forms.css']
})
export class TelasFormsComponent implements OnInit {
  @Input() tarefa: any;
  @Input() titulo: string = 'Nova Tarefa';
  @Input() textoBotao: string = 'Salvar';
  @Output() onSubmit = new EventEmitter<any>();

  categorias = ['Doméstico', 'Pessoal', 'Trabalho'];
  formInvalido: boolean = true;

  ngOnInit() {
    if (!this.tarefa) {
      this.tarefa = {
        nome: '',
        prioridade: 'Média',
        dataLimite: '',
        categoria: ''
      };
    }
  }

  submitForm() {
    if (this.isFormValid()) {
      this.onSubmit.emit(this.tarefa);
    }
  }

  isFormValid(): boolean {
    const isValid = this.tarefa.nome &&
                    this.tarefa.prioridade &&
                    this.tarefa.dataLimite &&
                    this.tarefa.categoria;
    this.formInvalido = !isValid;
    return isValid;
  }

  selecionarCategoria(cat: string) {
    this.tarefa.categoria = cat;
    this.isFormValid();
  }
}
