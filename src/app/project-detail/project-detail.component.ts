import { Component, OnInit, OnDestroy } from '@angular/core';
import { Image } from '../shared/image.interface';
import { Project } from '../shared/project.model';
import { DemoButton, getDemoButton, getYoutubeId, isWebURL } from '../shared/project-urls';
import { ProjectsService } from '../services/projects.service';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.scss']
})
export class ProjectDetailComponent implements OnInit, OnDestroy {
  projectDetails: Project;
  images: Image[];
  videoId: string | null;
  demoButton: DemoButton | null;
  hasCode: boolean;
  private projectSelectedSub: Subscription;
  @Output() closeModal = new EventEmitter<null>();

  constructor(private projectService: ProjectsService) { }

  ngOnInit(): void {
    this.projectSelectedSub = this.projectService.projectSelectedObserv
      // null means the window is closing
      .pipe(filter(project => project !== null))
      .subscribe((project: Project) => {
        this.projectDetails = project;
        this.images = project.album ? project.album.images : [];
        this.videoId = project.hasVideo ? getYoutubeId(project.videoURL) : null;
        this.demoButton = getDemoButton(project.demoURL, project.codeURL);
        this.hasCode = isWebURL(project.codeURL);
      });
  }

  // gold shows a trophy, the others show their place
  get awardPlace(): string {
    return { silver: "2", bronze: "3" }[this.projectDetails.awardLevel] || "";
  }

  onCloseModal() {
    this.closeModal.emit(null);
  }

  ngOnDestroy() {
    if (this.projectSelectedSub) {
      this.projectSelectedSub.unsubscribe();
    }
  }

}
