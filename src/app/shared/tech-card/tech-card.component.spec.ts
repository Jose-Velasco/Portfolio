import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TechCardComponent } from './tech-card.component';

describe('TechCardComponent', () => {
  let component: TechCardComponent;
  let fixture: ComponentFixture<TechCardComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TechCardComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TechCardComponent);
    component = fixture.componentInstance;
  });

  it('should describe the icon with the skill name', () => {
    component.icon = { name: "Python", imageURL: "data:," };
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector("img").alt).toBe("Python");
  });

  it('should show the name when a skill has no icon', () => {
    component.icon = { name: "Slurm", imageURL: "#" };
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector("img")).toBeNull();
    expect(fixture.nativeElement.textContent).toContain("Slurm");
  });
});
