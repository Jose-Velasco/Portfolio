export interface DemoButton {
  label: "Live demo" | "View notebook" | "Download app";
  icon: "demo" | "notebook" | "download";
}

const YOUTUBE_ID = /^[\w-]{11}$/;

// Empty links are saved as "" or "#", and neither one is a web address.
function parseWebURL(url: string): URL | null {
  try {
    const parsed = new URL(url);
    return /^https?:$/.test(parsed.protocol) ? parsed : null;
  } catch {
    return null;
  }
}

function withoutLastSlash(url: string): string {
  return url.replace(/\/$/, "");
}

export function isWebURL(url: string): boolean {
  return parseWebURL(url) !== null;
}

export function isYoutubeId(id: string): boolean {
  return YOUTUBE_ID.test(id);
}

// Accepts the links YouTube gives out: watch?v=, youtu.be, embed, shorts and live.
export function getYoutubeId(url: string): string | null {
  const parsed = parseWebURL(url);
  if (!parsed) {
    return null;
  }
  const host = parsed.hostname.replace(/^(www|m)\./, "");
  const [first, second] = parsed.pathname.split("/").filter(part => part);
  let id: string | null = null;
  if (host === "youtu.be") {
    id = first;
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    id = ["embed", "shorts", "live"].includes(first) ? second : parsed.searchParams.get("v");
  }
  return isYoutubeId(id) ? id : null;
}

// Works out the first button from where the demo link goes. No button is better
// than one that says "demo" but opens the code again or just a GitHub profile.
export function getDemoButton(demoURL: string, codeURL: string): DemoButton | null {
  const parsed = parseWebURL(demoURL);
  if (!parsed || withoutLastSlash(demoURL) === withoutLastSlash(codeURL)) {
    return null;
  }
  const path = parsed.pathname.split("/").filter(part => part);
  if (parsed.hostname.replace(/^www\./, "") === "github.com") {
    if (path.length < 2) {
      return null;
    }
    if (path[2] === "releases") {
      return { label: "Download app", icon: "download" };
    }
  }
  if (parsed.pathname.endsWith(".ipynb")) {
    return { label: "View notebook", icon: "notebook" };
  }
  return { label: "Live demo", icon: "demo" };
}
