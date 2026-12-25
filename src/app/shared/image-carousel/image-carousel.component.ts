import { Component, HostListener, Input } from '@angular/core';
import { Image } from '../image.interface';

@Component({
  selector: 'app-image-carousel',
  templateUrl: './image-carousel.component.html',
  styleUrls: ['./image-carousel.component.scss']
})
export class ImageCarouselComponent {
  @Input() images: Image[] = [];
  // when there is a video it becomes the first slide
  @Input() videoId: string | null = null;
  currentIndex = 0;
  isFullScreen = false;
  // the YouTube player only loads after a click on play
  isPlaying = false;

  get slideCount(): number {
    return this.images.length + (this.videoId ? 1 : 0);
  }

  get slides(): number[] {
    return Array.from({ length: this.slideCount }, (_, index) => index);
  }

  get counter(): string {
    return `${this.currentIndex + 1} of ${this.slideCount}`;
  }

  // null while the video slide is showing
  get currentImage(): Image | null {
    return this.isVideo(this.currentIndex) ? null : this.images[this.currentIndex - (this.videoId ? 1 : 0)];
  }

  isVideo(index: number): boolean {
    return !!this.videoId && index === 0;
  }

  // goes around at both ends
  showSlide(index: number): void {
    this.isPlaying = false;
    this.currentIndex = (index + this.slideCount) % this.slideCount;
  }

  onNext(): void {
    this.showSlide(this.currentIndex + 1);
  }

  onPrevious(): void {
    this.showSlide(this.currentIndex - 1);
  }

  onPlay(): void {
    this.isPlaying = true;
  }

  setFullScreen(isFullScreen: boolean): void {
    this.isPlaying = false;
    this.isFullScreen = isFullScreen;
  }

  // stopping the event here keeps the project window open, see ProjectInfoModalComponent
  @HostListener('document:keydown.escape', ['$event'])
  onEscape(event: KeyboardEvent): void {
    if (this.isFullScreen) {
      event.stopPropagation();
      this.setFullScreen(false);
    }
  }
}
