import { Album, Image } from "./image.interface";
import { TechIcon } from "./tech-icon.interface";

export type AwardLevel = "" | "gold" | "silver" | "bronze";

export class Project {
  constructor(
    private _id,
    public title: string,
    public abstract: string,
    public details: string,
    public demoURL: string,
    public codeURL: string,
    public videoURL: string,
    public album: Album | null,
    public tech_skills: TechIcon[],
    public isFeatured: boolean,
    public hasVideo: boolean,
    public award: string,
    public awardDetail: string,
    public awardLevel: AwardLevel,
  ) {}

  get id() { return this._id; }

  // The value of ?project= in the address, such as "12-urban-syn". Only the number
  // is used to find the project, so links keep working after a title changes.
  get link(): string {
    const words = this.title
      .normalize("NFD").replace(/[\u0300-\u036f'’]/g, "")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return words ? `${this.id}-${words}` : `${this.id}`;
  }

  matchesLink(link: string | null): boolean {
    return parseInt(link, 10) === this.id;
  }

  // The API sends "#" as the thumbnail when no image is marked as default, and
  // null as the album when it was deleted. The first image is the next best choice.
  get cardImage(): Image | null {
    const images = this.album ? this.album.images : [];
    return images.find(image => image.image === this.album.thumbnail) || images[0] || null;
  }
}
