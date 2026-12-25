import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-project-image',
  templateUrl: './project-image.component.html',
  styleUrls: ['./project-image.component.scss']
})
export class ProjectImageComponent {
  // an empty url shows a small cloud in place of the image
  @Input() imageURL = "";
  @Input() description = "";
}
