import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TelaTarefaNovaComponent } from './tela-tarefa-nova';

describe('TelaTarefaNova', () => {
  let component: TelaTarefaNovaComponent;
  let fixture: ComponentFixture<TelaTarefaNovaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TelaTarefaNovaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TelaTarefaNovaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
