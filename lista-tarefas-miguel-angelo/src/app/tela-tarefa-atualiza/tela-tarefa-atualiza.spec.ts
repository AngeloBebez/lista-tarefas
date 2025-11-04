import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TelaTarefaAtualizaComponent } from './tela-tarefa-atualiza';

describe('TelaTarefaAtualiza', () => {
  let component: TelaTarefaAtualizaComponent;
  let fixture: ComponentFixture<TelaTarefaAtualizaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TelaTarefaAtualizaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TelaTarefaAtualizaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
