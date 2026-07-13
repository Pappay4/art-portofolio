import { projects } from "@/lib/data";
import ProjectDetailClient from "./ProjectDetailClient";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectDetailPage() {
  return <ProjectDetailClient />;
}
