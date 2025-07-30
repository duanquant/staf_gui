import {ComponentFixture, TestBed, fakeAsync} from '@angular/core/testing';

import {CountDownComponent} from './count-down.component';

describe('CountDownComponent', () => {
  let component: CountDownComponent;
  let fixture: ComponentFixture<CountDownComponent>;
  const reserved_from = new Date().setDate(new Date().getDate() + 3);
  const reserved_to = new Date().setDate(new Date().getDate() + 4);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CountDownComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CountDownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should call getTimeDifference', () => {
    component.reserved_from = new Date().setDate(new Date().getDate() + 3);
    component.reserved_to = new Date().setDate(new Date().getDate() + 1);
    component.getTimeDifference();
    expect(component.validDataBlue).toBe(true);
    component.reserved_from = new Date().setDate(new Date().getDate() - 1);
    component.reserved_to = new Date().setDate(new Date().getDate() + 1);
    component.getTimeDifference();
    expect(component.validDataGreen).toBe(true);
    component.reserved_from = new Date().setDate(new Date().getDate() - 3);
    component.reserved_to = new Date().setDate(new Date().getDate() - 4);
    component.getTimeDifference();
    expect(component.validDataRed).toBe(true);
  });
  it('should call allocateTimeUnits', () => {
    const reserved_from = new Date().setDate(new Date().getDate() + 3);
    component.allocateTimeUnits(new Date(reserved_from).getTime() - new Date().getTime());
  });
});
