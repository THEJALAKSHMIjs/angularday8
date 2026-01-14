import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuiltinFormComponent } from './builtin-form.component';

describe('BuiltinFormComponent', () => {
  let component: BuiltinFormComponent;
  let fixture: ComponentFixture<BuiltinFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuiltinFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BuiltinFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
