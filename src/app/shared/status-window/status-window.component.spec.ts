import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { StatusWindowComponent } from './status-window.component';

describe('StatusWindowComponent', () => {
  let fixture: ComponentFixture<StatusWindowComponent>;
  let element: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [StatusWindowComponent]
    });
    fixture = TestBed.createComponent(StatusWindowComponent);
    element = fixture.nativeElement;
  });

  it('should show only the loading message while loading', () => {
    fixture.detectChanges();
    expect(element.textContent).toContain("Loading projects");
    expect(element.querySelector("button")).toBeNull();
    expect(element.querySelector(".drop")).toBeNull();
  });

  it('should show the error message and ask for a retry on click', () => {
    let retries = 0;
    fixture.componentInstance.retry.subscribe(() => retries++);
    fixture.componentInstance.hasFailed = true;
    fixture.detectChanges();
    expect(element.textContent).toContain("Projects couldn't load");
    expect(element.querySelector("a").href).toBe("https://github.com/Jose-Velasco");
    element.querySelector("button").click();
    expect(retries).toBe(1);
  });
});
