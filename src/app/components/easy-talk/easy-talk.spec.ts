import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EasyTalk } from './easy-talk';

describe('EasyTalk', () => {
  let component: EasyTalk;
  let fixture: ComponentFixture<EasyTalk>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EasyTalk]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EasyTalk);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
