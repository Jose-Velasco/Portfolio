import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { isYoutubeId } from '../project-urls';

@Pipe({
  name: 'safe'
})
export class SafePipePipe implements PipeTransform {

  constructor(private sanitizer: DomSanitizer) {}

  // Turns a YouTube video id into an address for an iframe. The bypass switches off
  // Angular's safety check, so nothing but a real video id may get this far.
  transform(videoId: string): SafeResourceUrl | null {
    if (!isYoutubeId(videoId)) {
      return null;
    }
    return this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`);
  }

}
