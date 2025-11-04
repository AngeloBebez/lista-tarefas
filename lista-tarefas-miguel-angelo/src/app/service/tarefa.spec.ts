import { TestBed } from '@angular/core/testing';
import { TarefaService } from './tarefa';

describe('TarefaService', () => {
  let service: TarefaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TarefaService);
  });

  it('deve ser criado', () => {
    expect(service).toBeTruthy();
  });

  it('deve adicionar uma tarefa', () => {
    service.adicionarTarefa({
      nome: 'Teste',
      prioridade: 'Alta',
      dataLimite: '2025-01-01',
      categoria: 'Trabalho'
    });

    expect(service.listarTarefas().length).toBe(1);
  });
});
