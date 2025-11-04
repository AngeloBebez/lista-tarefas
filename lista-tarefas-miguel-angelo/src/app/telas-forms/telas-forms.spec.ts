import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TelasFormsComponent } from './telas-forms';

describe('TelasForms', () => {
  let component: TelasFormsComponent;
  let fixture: ComponentFixture<TelasFormsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TelasFormsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TelasFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
