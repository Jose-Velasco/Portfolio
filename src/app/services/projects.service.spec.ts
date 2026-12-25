import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { ProjectsService } from './projects.service';
import { Project } from '../shared/project.model';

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
});
