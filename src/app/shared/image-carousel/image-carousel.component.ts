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

  // a click on the dark area around the image closes full screen
  onFullScreenClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const isOnControls = target.closest("button, .full-screen-controls, .video-preview") !== null;
    if (!isOnControls && !this.isOnPicture(event)) {
      this.setFullScreen(false);
    }
  }

  // The image element fills the whole stage and the picture is centered inside it,
  // so the empty space beside the picture also counts as a click on the image.
  private isOnPicture(event: MouseEvent): boolean {
    const image = event.target;
    if (!(image instanceof HTMLImageElement)) {
      return false;
    }
    const box = image.getBoundingClientRect();
    const scale = Math.min(box.width / image.naturalWidth, box.height / image.naturalHeight);
    const fromCenterX = Math.abs(event.clientX - (box.left + box.width / 2));
    const fromCenterY = Math.abs(event.clientY - (box.top + box.height / 2));
    return fromCenterX <= image.naturalWidth * scale / 2 && fromCenterY <= image.naturalHeight * scale / 2;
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
