import { ChangeDetectorRef, Component, EventEmitter, HostListener, Inject, OnDestroy, OnInit, Output } from '@angular/core';
import { DOCUMENT, Location } from '@angular/common';
import { Observable, SubscriptionLike } from 'rxjs';
import { map } from 'rxjs/operators';
import { MediaLinksService } from '../../services/media-links.service';
import { ProjectsService } from '../../services/projects.service';
import { MediaLink } from '../media-link.interface';

type Section = "featured" | "skills" | "earlier";

@Component({
  selector: 'app-nav-hamburger',
  templateUrl: './nav-hamburger.component.html',
  styleUrls: ['./nav-hamburger.component.scss']
})
export class NavHamburgerComponent implements OnInit, OnDestroy {
  @Output() sectionSelected = new EventEmitter<Section>();
  isOpen = false;
  hasEarlierWork: Observable<boolean>;
  private historySub: SubscriptionLike;

  constructor(
    private changeDetector: ChangeDetectorRef,
    private location: Location,
    private mediaLinksService: MediaLinksService,
    private projectsService: ProjectsService,
    @Inject(DOCUMENT) private document: Document) { }

  ngOnInit(): void {
    // the section is not on the page until there are projects to show in it
    this.hasEarlierWork = this.projectsService.earlierProjects.pipe(map(projects => projects.length > 0));
    // steps made by the router have a state without isMenuOpen, so this has to become a real true or false
    this.historySub = this.location.subscribe(({ state }) => this.setOpen(!!(state && state.isMenuOpen)));
  }

  get mediaLinks(): MediaLink {
    return this.mediaLinksService.links;
  }

  // Opening adds a step to the history with the same address, so the Back button
  // closes the menu instead of leaving the site.
  open(): void {
    this.setOpen(true);
    this.location.go(this.location.path(), "", { isMenuOpen: true });
  }

  // Takes that step out again, so nobody has to press Back twice afterwards.
  @HostListener('window:keydown.escape')
  close(): void {
    if (this.isOpen) {
      this.setOpen(false);
      this.location.back();
    }
  }

  // Works like a normal link within a page, so Back returns to where the visitor was.
  // The step in the history stays, because going back would also undo the scrolling.
  onSelectSection(section: Section): void {
    this.setOpen(false);
    this.location.replaceState(this.location.path());
    // removes the menu right away, so it gives the focus back before the section takes it
    this.changeDetector.detectChanges();
    this.sectionSelected.emit(section);
  }

  private setOpen(isOpen: boolean): void {
    if (isOpen !== this.isOpen) {
      this.isOpen = isOpen;
      // global class that keeps the page behind from scrolling
      this.document.body.classList.toggle("ovh", isOpen);
    }
  }

  // also runs when the screen gets wide enough for the side tabs
  ngOnDestroy(): void {
    this.close();
    this.historySub.unsubscribe();
  }

}
