import { Album } from './image.interface';
import { Project } from './project.model';

describe('Project', () => {
  const first = { name: "First image", image: "first.png" };
  const second = { name: "Second image", image: "second.png" };

  function projectWithAlbum(album: Album | null): Project {
    return new Project(1, "Title", "", "", "", "", "", album, [], false, false, "", "", "");
  }

  it('should use the default image on its card', () => {
    expect(projectWithAlbum({ images: [first, second], thumbnail: "second.png" }).cardImage).toBe(second);
  });

  it('should use the first image when none is marked as default', () => {
    expect(projectWithAlbum({ images: [first, second], thumbnail: "#" }).cardImage).toBe(first);
  });

  it('should have no card image when the album is empty or deleted', () => {
    expect(projectWithAlbum({ images: [], thumbnail: "#" }).cardImage).toBeNull();
    expect(projectWithAlbum(null).cardImage).toBeNull();
  });

  describe('link', () => {
    function projectWithTitle(title: string): Project {
      return new Project(12, title, "", "", "", "", "", null, [], false, false, "", "", "");
    }

    it('should hold the number and the words of the title', () => {
      expect(projectWithTitle("URBAN-SYN").link).toBe("12-urban-syn");
      expect(projectWithTitle("José's  C++ app!").link).toBe("12-joses-c-app");
      expect(projectWithTitle("???").link).toBe("12");
    });

    it('should be found by its number only', () => {
      const project = projectWithTitle("New title");
      expect(project.matchesLink("12-old-title")).toBe(true);
      expect(project.matchesLink("12")).toBe(true);
      expect(project.matchesLink("1-new-title")).toBe(false);
      expect(project.matchesLink("new-title")).toBe(false);
      expect(project.matchesLink(null)).toBe(false);
    });
  });
});
