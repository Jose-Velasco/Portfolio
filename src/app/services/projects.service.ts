import { Injectable } from '@angular/core';
import { Project } from '../shared/project.model';
import { Observable, BehaviorSubject, throwError, timer } from 'rxjs';
import { map, mergeMap, retryWhen, timeout } from 'rxjs/operators';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { environment } from "../../environments/environment";

const MAX_RETRIES = 2;
const FIRST_RETRY_DELAY_MS = 1000;
// covers all the tries together, because a server that never answers sends no error to retry on
const LOAD_TIME_LIMIT_MS = 10000;

@Injectable({
  providedIn: 'root'
})
export class ProjectsService {
  public projectSelected = new BehaviorSubject<Project>(null);
  private readonly _backendApiURL: string = environment.backendApiURL;
  private _httpHeaders = new HttpHeaders({"Content-Type": "application/json"});

  constructor(private http: HttpClient) { }

  private _projects = new BehaviorSubject<Project[]>([]);

  readonly projects: Observable<Project[]> = this._projects.asObservable();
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
    return this.http.get<Project[]>(`${this._backendApiURL}/projects`, {headers: this._httpHeaders}).pipe(
      retryWhen(errors => errors.pipe(
        mergeMap((error, retryCount) => {
          if (retryCount >= MAX_RETRIES || !this.canRecover(error)) {
            return throwError(error);
          }
          // the wait doubles each time, so a struggling server gets room to recover
          return timer(FIRST_RETRY_DELAY_MS * 2 ** retryCount);
        })
      )),
      timeout(LOAD_TIME_LIMIT_MS)
    );
  }

  // status 0 means no answer at all, 429 is too many requests and 5xx is a server error
  private canRecover(error: HttpErrorResponse): boolean {
    return error.status === 0 || error.status === 429 || error.status >= 500;
  }

  get projectSelectedObserv(): Observable<Project> {
    return this.projectSelected.asObservable();
  }

  onProjectSelected(project: Project): void {
    this.projectSelected.next(project);
  }
}
