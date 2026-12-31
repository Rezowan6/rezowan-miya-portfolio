import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import type { Project } from "../../../config/projects";
import ProjectTechnologyBadge from "../../common/ProjectTechnologyBadge";

interface ProjectCardProps {
	project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
	return (
		<article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-theme-border bg-theme-card transition-all duration-300 hover:-translate-y-1 hover:border-theme-primary/40 hover:shadow-xl hover:shadow-theme-primary/5">
			<div className="relative aspect-video overflow-hidden bg-theme-background">
				<img
					src={project.image}
					alt={`${project.title} preview`}
					loading="lazy"
					className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
				/>
			</div>

			<div className="flex flex-1 flex-col p-5">
				<h3 className="text-lg font-semibold text-theme-foreground">
					{project.title}
				</h3>

				<p className="mt-2 line-clamp-3 text-sm leading-6 text-theme-muted">
					{project.description}
				</p>

				<div className="mt-4 flex flex-wrap gap-2">
					{project.technologies.slice(0, 5).map((technology) => (
						<ProjectTechnologyBadge key={technology} technology={technology} />
					))}

					{project.technologies.length > 5 && (
						<span className="rounded-full border border-theme-border px-3 py-1.5 text-xs text-theme-muted">
							+{project.technologies.length - 5} more
						</span>
					)}
				</div>

				<div className="mt-auto pt-6">
					<Link
						to={`/project/${project.id}`}
						className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-theme-primary px-4 py-3 text-sm font-semibold text-theme-button-text transition-all hover:bg-theme-primary-hover"
					>
						View Project
						<ArrowRight size={16} />
					</Link>
				</div>
			</div>
		</article>
	);
}
