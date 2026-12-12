import {
  allBrews,
  allCrafts,
  allPhotos,
} from "@/.content-collections/generated";
import { MetadataRoute } from "next";

const crafts = allCrafts.map((craft) => ({
  url: `https://v3.mxkaske.dev${craft.url}`,
  lastModified: craft.date,
}));

const brews = allBrews.map((brew) => ({
  url: `https://v3.mxkaske.dev${brew.url}`,
  lastModified: brew.date,
}));

const photos = allPhotos.map((photo) => ({
  url: `https://v3.mxkaske.dev${photo.url}`,
  lastModified: photo.date,
}));

const rest = [
  {
    url: "https://v3.mxkaske.dev",
    lastModified: new Date(),
  },
  {
    url: "https://v3.mxkaske.dev/craft",
    lastModified: new Date(),
  },
  {
    url: "https://v3.mxkaske.dev/brew",
    lastModified: new Date(),
  },
  {
    url: "https://v3.mxkaske.dev/gallery",
    lastModified: new Date(),
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...crafts, ...brews, ...photos, ...rest];
}
