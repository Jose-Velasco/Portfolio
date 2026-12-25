export interface Image {
  name: string;
  image: string;
}

export interface Album {
  images: Image[];
  thumbnail: string;
}
