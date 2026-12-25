import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MediaLinksService } from 'src/app/services/media-links.service';

@Component({
  selector: 'app-status-window',
  templateUrl: './status-window.component.html',
  styleUrls: ['./status-window.component.scss']
})
export class StatusWindowComponent {
  @Input() hasFailed = false;
  @Output() retry = new EventEmitter<void>();

  constructor(private mediaLinksService: MediaLinksService) { }

  get githubURL(): string {
    return this.mediaLinksService.links.github;
  }
}
