import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TelaHomeComponent } from './tela-home';

describe('TelaHome', () => {
  let component: TelaHomeComponent;
  let fixture: ComponentFixture<TelaHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TelaHomeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TelaHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
