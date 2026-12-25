import { A11yModule } from '@angular/cdk/a11y';
import { Location } from '@angular/common';
import { SpyLocation } from '@angular/common/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectsService } from '../../services/projects.service';
import { NavHamburgerComponent } from './nav-hamburger.component';

describe('NavHamburgerComponent', () => {
  let component: NavHamburgerComponent;
  let fixture: ComponentFixture<NavHamburgerComponent>;
  let element: HTMLElement;
  let location: SpyLocation;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ A11yModule, HttpClientTestingModule ],
      declarations: [ NavHamburgerComponent ],
      providers: [ { provide: Location, useClass: SpyLocation } ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(NavHamburgerComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    location = TestBed.get(Location);
    // the fake location only forgets the steps ahead of it when it is past its first step
    // and the router saves a navigationId with every step
    location.go("/start", "", { navigationId: 1 });
    fixture.detectChanges();
  });

  function click(selector: string): void {
    element.querySelector<HTMLElement>(selector).click();
    fixture.detectChanges();
  }

  function sectionNames(): string[] {
    return Array.from(element.querySelectorAll(".section-btn")).map(button => button.textContent.trim());
  }

  it('should close with the red dot, a tap outside and Escape', () => {
    const pressEscape = () => window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    [() => click(".close-btn"), () => click(".backdrop"), pressEscape].forEach(close => {
      click(".menu-btn");
      expect(component.isOpen).toBe(true);
      expect(document.body.classList).toContain("ovh");
      close();
      expect(component.isOpen).toBe(false);
      expect(document.body.classList).not.toContain("ovh");
    });
  });

  it('should close with the Back button', () => {
    click(".menu-btn");
    location.back();
    expect(component.isOpen).toBe(false);
    expect(document.body.classList).not.toContain("ovh");
  });

  it('should only go back in the history when the menu is open', () => {
    const back = spyOn(location, "back");
    component.close();
    expect(back).not.toHaveBeenCalled();
    click(".menu-btn");
    click(".close-btn");
    expect(back).toHaveBeenCalledTimes(1);
  });

  it('should close and then tell which section to show', () => {
    const selected: string[] = [];
    component.sectionSelected.subscribe((section: string) => selected.push(section));
    click(".menu-btn");
    const back = spyOn(location, "back");
    click(".section-btn:nth-child(2)");
    expect(component.isOpen).toBe(false);
    expect(back).not.toHaveBeenCalled();
    expect(selected).toEqual(["skills"]);
  });

  it('should only link to Earlier work when that section is on the page', () => {
    const projectsService: ProjectsService = TestBed.get(ProjectsService);
    click(".menu-btn");
    expect(sectionNames()).toEqual(["Featured projects", "Skills"]);

    projectsService.setProjects([{ id: 1, title: "Old project", isFeatured: false }]);
    fixture.detectChanges();
    expect(sectionNames()).toEqual(["Featured projects", "Skills", "Earlier work"]);
  });
});
