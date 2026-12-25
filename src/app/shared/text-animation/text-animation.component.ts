import { Component, OnInit, OnDestroy } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';

@Component({
  selector: 'app-text-animation',
  templateUrl: './text-animation.component.html',
  styleUrls: ['./text-animation.component.scss']
})
export class TextAnimationComponent implements OnInit, OnDestroy {
  // \u00a0 is a space that never breaks, so on phones the second line is "Software Engineer.../>"
  readonly fullText = "<...AI/ML Engineer and Software\u00a0Engineer.../>";
  private readonly _msPerLetter = 160;
  private _typedLetterCount = 0;
  private _animationTimer: ReturnType<typeof setTimeout>;

  constructor(private breakpointObserver: BreakpointObserver) { }

  get typedText(): string {
    return this.fullText.slice(0, this._typedLetterCount);
  }

  get untypedText(): string {
    return this.fullText.slice(this._typedLetterCount);
  }

  ngOnInit(): void {
    if (this.breakpointObserver.isMatched("(prefers-reduced-motion: reduce)")) {
      this._typedLetterCount = this.fullText.length;
      return;
    }
    this.typeNextLetter();
  }

  // types one letter, then sets a timer for the next one until all of the text is typed
  private typeNextLetter(): void {
    this._typedLetterCount++;
    if (this._typedLetterCount < this.fullText.length) {
      this._animationTimer = setTimeout(() => this.typeNextLetter(), this._msPerLetter);
    }
  }

  ngOnDestroy(): void {
    clearTimeout(this._animationTimer);
  }

}
