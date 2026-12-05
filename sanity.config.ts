import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { filmSchema } from "./src/sanity/schemaTypes/film";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;

export default defineConfig({
  name: "second-take",
  title: "Second Take",
  projectId: projectId || "your-project-id",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  basePath: "/studio",
  plugins: [structureTool(), visionTool()],
  schema: { types: [filmSchema] },
});
