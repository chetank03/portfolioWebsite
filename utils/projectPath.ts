import { Project } from "../typings";

export const projectSlug = (project: Project) =>
  project._id.replace(/^project-/, "");

export const projectPath = (project: Project) =>
  `/projects/${projectSlug(project)}`;
