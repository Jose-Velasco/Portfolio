import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { ProjectsService } from '../services/projects.service';
import { Project } from '../shared/project.model';

@Component({
  selector: 'app-earlier-work',
  templateUrl: './earlier-work.component.html',
  styleUrls: ['./earlier-work.component.scss']
})
export class EarlierWorkComponent implements OnInit {
  projects: Observable<Project[]>;

  constructor(private projectService: ProjectsService) { }

  ngOnInit(): void {
    this.projects = this.projectService.earlierProjects;
  }

  onViewProject(selectedProject: Project): void {
    this.projectService.onProjectSelected(selectedProject);
  }

}
