import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NotFound } from './not-found';

describe('NotFound', () => {
  let component: NotFound;
  let fixture: ComponentFixture<NotFound>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotFound],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(NotFound);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('never lets you complete the task', async () => {
    const checkbox: HTMLInputElement = fixture.nativeElement.querySelector('input');
    const excuse = () => fixture.nativeElement.querySelector('[aria-live] p')?.textContent;
    checkbox.click();
    await fixture.whenStable();
    const first = excuse();
    checkbox.click();
    await fixture.whenStable();
    expect(checkbox.checked).toBe(false);
    expect(first).toBeTruthy();
    expect(excuse()).not.toBe(first);
  });
});
