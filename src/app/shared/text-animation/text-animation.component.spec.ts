import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { BreakpointObserver } from '@angular/cdk/layout';

import { TextAnimationComponent } from './text-animation.component';

describe('TextAnimationComponent', () => {
  function createComponent(isMotionReduced: boolean) {
    TestBed.configureTestingModule({
      declarations: [TextAnimationComponent],
      providers: [{ provide: BreakpointObserver, useValue: { isMatched: () => isMotionReduced } }]
    });
    const fixture = TestBed.createComponent(TextAnimationComponent);
    fixture.detectChanges();
    return fixture;
  }

  it('should type the tagline one letter at a time', fakeAsync(() => {
    const component = createComponent(false).componentInstance;
    expect(component.typedText).toBe("<");
    tick(160);
    expect(component.typedText).toBe("<.");
    tick(160 * component.fullText.length);
    expect(component.typedText).toBe(component.fullText);
    expect(component.untypedText).toBe("");
  }));

  it('should show the whole tagline right away when motion is reduced', () => {
    const component = createComponent(true).componentInstance;
    expect(component.typedText).toBe(component.fullText);
  });

  it('should stop typing when it is destroyed', fakeAsync(() => {
    const fixture = createComponent(false);
    fixture.destroy();
    tick(1000);
    expect(fixture.componentInstance.typedText).toBe("<");
  }));
});
