import { Injectable } from '@angular/core';

export interface Tarefa {
  nome: string;
  prioridade: string;
  dataLimite: string;
  categoria: string;
  id?: number;
}

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private storageKey = 'tarefas_app';
  private tarefas: Tarefa[] = [];

  constructor() {
    const raw = localStorage.getItem(this.storageKey);
    if (raw) {
      try {
        this.tarefas = JSON.parse(raw) as Tarefa[];
      } catch (e) {
        console.error('Erro ao ler tarefas do localStorage', e);
        this.tarefas = [];
      }
    }
  }

  private persist() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.tarefas));
  }

  listarTarefas(): Tarefa[] {
    return this.tarefas;
  }

  adicionarTarefa(tarefa: Tarefa) {
    tarefa.id = tarefa.id ?? Date.now();
    this.tarefas.push({ ...tarefa });
    this.persist();
  }

  getTarefaById(idOrIndex: number): Tarefa | undefined {
    if (this.tarefas.length === 0) return undefined;

    const byId = this.tarefas.find(t => t.id === idOrIndex);
    if (byId) return byId;

    if (idOrIndex >= 0 && idOrIndex < this.tarefas.length) {
      return this.tarefas[idOrIndex];
    }

    return undefined;
  }

  editarTarefa(tarefaAtualizada: Tarefa) {
    if (tarefaAtualizada.id != null) {
      const idx = this.tarefas.findIndex(t => t.id === tarefaAtualizada.id);
      if (idx !== -1) {
        this.tarefas[idx] = { ...tarefaAtualizada };
        this.persist();
        return;
      }
    }
    const maybeIndex = typeof tarefaAtualizada.id === 'number' ? tarefaAtualizada.id : -1;
    if (maybeIndex >= 0 && maybeIndex < this.tarefas.length) {
      this.tarefas[maybeIndex] = { ...tarefaAtualizada };
      this.persist();
      return;
    }
    console.warn('editarTarefa: não encontrou tarefa para atualizar', tarefaAtualizada);
  }

  deletarTarefa(index: number) {
    if (index >= 0 && index < this.tarefas.length) {
      this.tarefas.splice(index, 1);
      this.persist();
    } else {
      console.warn('deletarTarefa: índice inválido', index);
    }
  }
}
