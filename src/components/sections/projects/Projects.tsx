import { projects } from "../../../config/projects";
import AnimatedItem from "../../animations/AnimatedItem";
import ProjectCard from "./ProjectCard";
import ProjectsHeader from "./ProjectsHeader";

export default function Projects() {
	return (
		<section
			id="projects"
			className="border-b border-theme-border bg-theme-background"
		>
			<div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
				<ProjectsHeader />

				<div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
					{projects.map((project, index) => (
						<AnimatedItem key={project.id} delay={index * 100}>
							<ProjectCard project={project} />
						</AnimatedItem>
					))}
				</div>
			</div>
		</section>
	);
}
