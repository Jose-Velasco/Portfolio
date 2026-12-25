import { getDemoButton, getYoutubeId, isWebURL } from './project-urls';

describe('project urls', () => {
  const github = "https://github.com/Jose-Velasco";

  function demoLabel(demoURL: string, codeURL: string = `${github}/some-repo`): string | null {
    const button = getDemoButton(demoURL, codeURL);
    return button && button.label;
  }

  describe('getDemoButton', () => {
    it('should name the button after what the link opens', () => {
      expect(demoLabel(`${github}/ns_ng_Flashcard_app/releases`)).toBe("Download app");
      expect(demoLabel(`${github}/League-Player-look-up/releases/tag/v1.0`)).toBe("Download app");
      expect(demoLabel(`${github}/gnn-music-recommendation/blob/main/cmpe252_project.ipynb`)).toBe("View notebook");
      expect(demoLabel("https://club.jvcodes.dev")).toBe("Live demo");
      expect(demoLabel("https://pathfinder-algorithmvisualizer.web.app/")).toBe("Live demo");
    });

    it('should have no button when there is nothing to show', () => {
      expect(demoLabel("")).toBeNull();
      expect(demoLabel("#")).toBeNull();
      expect(demoLabel(null)).toBeNull();
      expect(demoLabel(github)).toBeNull();
      expect(demoLabel(`${github}/`)).toBeNull();
      expect(demoLabel(`${github}/some-repo/`)).toBeNull();
    });
  });

  describe('getYoutubeId', () => {
    it('should accept normal YouTube links', () => {
      [
        "https://www.youtube.com/watch?v=5bWv0UDPgh0",
        "https://m.youtube.com/watch?t=30&v=5bWv0UDPgh0",
        "https://youtu.be/5bWv0UDPgh0?si=abc",
        "https://www.youtube.com/embed/5bWv0UDPgh0",
        "https://www.youtube.com/shorts/5bWv0UDPgh0",
      ].forEach(url => expect(getYoutubeId(url)).toBe("5bWv0UDPgh0", url));
    });

    it('should refuse everything else', () => {
      [
        "", "#", null,
        "https://www.youtube.com/",
        "https://www.youtube.com/watch?v=too-short",
        "https://www.youtube.com/watch?v=5bWv0UDPgh0/../../evil",
        "https://youtube.com.evil.com/watch?v=5bWv0UDPgh0",
        "https://github.com/Jose-Velasco",
      ].forEach(url => expect(getYoutubeId(url)).toBeNull(url));
    });
  });

  it('should only count http and https as web addresses', () => {
    expect(isWebURL("https://example.com")).toBe(true);
    expect(isWebURL("#")).toBe(false);
    expect(isWebURL("javascript:alert(1)")).toBe(false);
  });
});
