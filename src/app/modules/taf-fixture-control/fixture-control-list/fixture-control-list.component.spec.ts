import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FixtureControlListComponent } from './fixture-control-list.component';

describe('FixtureControlListComponent', () => {
  let component: FixtureControlListComponent;
  let fixture: ComponentFixture<FixtureControlListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FixtureControlListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FixtureControlListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});