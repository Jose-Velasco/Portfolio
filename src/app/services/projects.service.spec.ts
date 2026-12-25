import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ProjectsService } from './projects.service';
import { Project } from '../shared/project.model';
import { environment } from '../../environments/environment';

describe('ProjectsService', () => {
  let service: ProjectsService;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(ProjectsService);
  });

  it('should split the projects by isFeatured and keep their order', () => {
    let featured: Project[];
    let earlier: Project[];
    service.featuredProjects.subscribe(projects => featured = projects);
    service.earlierProjects.subscribe(projects => earlier = projects);

    service.setProjects([
      { id: 4, isFeatured: false },
      { id: 9, isFeatured: true },
      { id: 2, isFeatured: false },
      { id: 1, isFeatured: true },
    ]);

    expect(featured.map(project => project.id)).toEqual([9, 1]);
    expect(earlier.map(project => project.id)).toEqual([4, 2]);
  });

  describe('fetchProject', () => {
    const url = `${environment.backendApiURL}/projects`;
    let http: HttpTestingController;
    let result: string;

    beforeEach(() => {
      http = TestBed.inject(HttpTestingController);
      result = "loading";
    });

    afterEach(() => http.verify());

    function load() {
      service.fetchProject().subscribe(() => result = "loaded", () => result = "failed");
    }

    function failWith(status: number) {
      http.expectOne(url).flush("", { status, statusText: "Error" });
    }

    it('should wait 1s, then 2s, then give up on server errors', fakeAsync(() => {
      load();
      failWith(503);
      tick(999);
      http.expectNone(url);
      tick(1);
      failWith(503);
      tick(1999);
      http.expectNone(url);
      tick(1);
      expect(result).toBe("loading");
      failWith(503);
      expect(result).toBe("failed");
    }));

    it('should load when a retry works', fakeAsync(() => {
      load();
      http.expectOne(url).error(new ErrorEvent("no connection"));
      tick(1000);
      http.expectOne(url).flush([]);
      expect(result).toBe("loaded");
    }));

    it('should not retry errors that will not go away', fakeAsync(() => {
      load();
      failWith(404);
      expect(result).toBe("failed");
      tick(10000);
    }));

    it('should give up after 10s when the server never answers', fakeAsync(() => {
      load();
      const request = http.expectOne(url);
      tick(9999);
      expect(result).toBe("loading");
      tick(1);
      expect(result).toBe("failed");
      expect(request.cancelled).toBe(true);
    }));
  });
});
