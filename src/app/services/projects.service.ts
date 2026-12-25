import { Injectable } from '@angular/core';
import { Project } from '../shared/project.model';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from "../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class ProjectsService {
  public projectSelected = new BehaviorSubject<Project>(null);
  private readonly _backendApiURL: string = environment.backendApiURL;
  private _httpHeaders = new HttpHeaders({"Content-Type": "application/json"});

  constructor(private http: HttpClient) { }

  private _projects = new BehaviorSubject<Project[]>([]);

  // both keep the order set in the Django admin
  readonly featuredProjects: Observable<Project[]> = this._projects.pipe(
    map(projects => projects.filter(project => project.isFeatured))
  );
  readonly earlierProjects: Observable<Project[]> = this._projects.pipe(
    map(projects => projects.filter(project => !project.isFeatured))
  );

  setProjects(dataOfProjects: any[]) {
    const projects: Project[] = [];
    dataOfProjects.forEach((project: Project) => {
      project = new Project(
        project.id,
        project.title,
        project.abstract,
        project.details,
        project.demoURL,
        project.codeURL,
        project.videoURL,
        project.album,
        project.tech_skills,
        project.isFeatured,
        project.hasVideo,
        project.award,
        project.awardDetail,
        project.awardLevel
        );
        projects.push(project);
    });
    this._projects.next(projects);
  }

  fetchProject() {
    return this.http.get<Project[]>(`${this._backendApiURL}/projects`, {headers: this._httpHeaders});
  }

  get projectSelectedObserv(): Observable<Project> {
    return this.projectSelected.asObservable();
  }

  onProjectSelected(project: Project): void {
    this.projectSelected.next(project);
  }
}
