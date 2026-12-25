import { TestBed } from '@angular/core/testing';

import { SkillsKeyboardComponent } from './skills-keyboard.component';

describe('SkillsKeyboardComponent', () => {
  let element: HTMLElement;
  let component: SkillsKeyboardComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({ declarations: [SkillsKeyboardComponent] });
    const fixture = TestBed.createComponent(SkillsKeyboardComponent);
    fixture.detectChanges();
    component = fixture.componentInstance;
    element = fixture.nativeElement;
  });

  it('should show every skill with its name', () => {
    const shown = Array.from(element.querySelectorAll(".key:not(.key-row-name)")).map(key => key.textContent.trim());
    const expected = component.rows.reduce((names, row) => names.concat(row.keys.map(key => key.name)), []);
    expect(shown).toEqual(expected);
  });

  it('should keep spreading the taps out across rows', () => {
    expect(component.tapDelay(0, 0)).toBe("0.0s");
    expect(component.tapDelay(0, 6)).toBe("1.6s");
    expect(component.tapDelay(1, 0)).toBe("4.2s");
  });
});
