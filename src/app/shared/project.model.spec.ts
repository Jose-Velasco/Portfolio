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
});
