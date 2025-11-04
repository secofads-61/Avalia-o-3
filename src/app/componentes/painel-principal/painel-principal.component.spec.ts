import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PainelPrincipalComponent } from './painel-principal.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';

describe('PainelPrincipalComponent', () => {
  let component: PainelPrincipalComponent;
  let fixture: ComponentFixture<PainelPrincipalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PainelPrincipalComponent],
      imports: [HttpClientTestingModule, RouterTestingModule] // 👈 Adicione isto
    }).compileComponents();

    fixture = TestBed.createComponent(PainelPrincipalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
