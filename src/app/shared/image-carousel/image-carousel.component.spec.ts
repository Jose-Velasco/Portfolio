import { A11yModule } from '@angular/cdk/a11y';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SafePipePipe } from '../pipes/safe-pipe.pipe';
import { ImageCarouselComponent } from './image-carousel.component';

describe('ImageCarouselComponent', () => {
  const images = [{ name: "First chart", image: "" }, { name: "Second chart", image: "" }];
  let component: ImageCarouselComponent;
  let fixture: ComponentFixture<ImageCarouselComponent>;
  let element: HTMLElement;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [ A11yModule ],
      declarations: [ ImageCarouselComponent, SafePipePipe ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ImageCarouselComponent);
    component = fixture.componentInstance;
    element = fixture.nativeElement;
    component.images = images;
  });

  function click(label: string): void {
    element.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`).click();
    fixture.detectChanges();
  }

  it('should go around at both ends', () => {
    fixture.detectChanges();
    expect(component.counter).toBe("1 of 2");
    click("Previous");
    expect(component.currentImage).toBe(images[1]);
    click("Next");
    expect(component.currentImage).toBe(images[0]);
  });

  it('should show the video first and the images after it', () => {
    component.videoId = "5bWv0UDPgh0";
    fixture.detectChanges();
    expect(component.counter).toBe("1 of 3");
    expect(component.currentImage).toBeNull();
    expect(element.querySelector('button[aria-label="Play video"]')).not.toBeNull();
    click("Next");
    expect(component.currentImage).toBe(images[0]);
  });

  it('should hide the arrows when there is only one slide', () => {
    component.images = [images[0]];
    fixture.detectChanges();
    expect(element.querySelector('button[aria-label="Next"]')).toBeNull();
    expect(element.querySelector('button[aria-label="View full screen"]')).not.toBeNull();
  });

  it('should leave full screen on a click outside the image but not on the controls', () => {
    fixture.detectChanges();
    click("View full screen");
    element.querySelector<HTMLElement>(".full-screen-controls").click();
    expect(component.isFullScreen).toBe(true);
    element.querySelector<HTMLElement>(".full-screen").click();
    expect(component.isFullScreen).toBe(false);
  });

  it('should leave full screen on Escape without closing the project window', () => {
    const onWindowEscape = jasmine.createSpy("onWindowEscape");
    const pressEscape = () => element.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    document.body.appendChild(element);
    window.addEventListener("keydown", onWindowEscape);
    fixture.detectChanges();
    click("View full screen");

    pressEscape();
    expect(component.isFullScreen).toBe(false);
    expect(onWindowEscape).not.toHaveBeenCalled();
    pressEscape();
    expect(onWindowEscape).toHaveBeenCalledTimes(1);

    window.removeEventListener("keydown", onWindowEscape);
  });
});
