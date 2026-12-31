import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import { projects } from "../../../config/projects";
import ProjectTechnologyBadge from "../../common/ProjectTechnologyBadge";
import { DemoCredentials } from "./DemoCredentials";

export default function ProjectDetails() {
	const { id } = useParams<{ id: string }>();
	const project = projects.find((item) => item.id === id);

	const images = project
		? project.gallery?.length
			? project.gallery
			: [project.image]
		: [];

	const [selectedImage, setSelectedImage] = useState("");

	if (!project) {
		return (
			<main className="flex min-h-screen items-center justify-center bg-theme-background px-6">
				<div className="text-center">
					<h1 className="text-3xl font-bold text-theme-foreground">
						Project Not Found
					</h1>
					<p className="mt-3 text-theme-muted">
						The requested project could not be found.
					</p>
					<Link
						to="/#projects"
						className="mt-6 inline-flex items-center gap-2 text-theme-primary"
					>
						<ArrowLeft size={16} />
						Back to Projects
					</Link>
				</div>
			</main>
		);
	}

	const activeImage = images.includes(selectedImage)
		? selectedImage
		: images[0];

	const cardClass =
		"rounded-2xl border border-theme-border bg-theme-card p-5 sm:p-8";

	const headingClass = "text-xl font-bold text-theme-foreground";

	return (
		<main className="min-h-screen bg-theme-background px-5 pb-20 pt-28">
			<div className="mx-auto max-w-6xl space-y-6">
				<Link
					to="/#projects"
					className="inline-flex items-center gap-2 text-sm font-semibold text-theme-primary transition hover:opacity-80"
				>
					<ArrowLeft size={17} />
					Back to Projects
				</Link>

				{/* Project Gallery */}
				<section className={cardClass}>
					<div className="overflow-hidden rounded-xl bg-theme-background">
						<img
							src={activeImage}
							alt={project.title}
							className="aspect-video w-full object-contain object-top"
						/>
					</div>

					{images.length > 1 && (
						<div className="mt-4 flex gap-3 overflow-x-auto pb-2">
							{images.map((image, index) => (
								<button
									key={image}
									type="button"
									onClick={() => setSelectedImage(image)}
									aria-label={`View project image ${index + 1}`}
									aria-pressed={activeImage === image}
									className={`shrink-0 overflow-hidden rounded-lg border-2 transition ${
										activeImage === image
											? "border-theme-primary"
											: "border-theme-border opacity-60 hover:opacity-100"
									}`}
								>
									<img
										src={image}
										alt={`${project.title} screenshot ${index + 1}`}
										className="h-16 w-24 object-cover object-top"
										loading="lazy"
									/>
								</button>
							))}
						</div>
					)}
				</section>

				{/* Project Information */}
				<section className={`${cardClass} space-y-5`}>
					<div>
						<h1 className="text-2xl font-bold text-theme-foreground sm:text-4xl">
							{project.title}
						</h1>

						<p className="mt-4 leading-7 text-theme-muted">
							{project.description}
						</p>
					</div>

					<div className="flex flex-wrap gap-2">
						{project.technologies.map((technology) => (
							<ProjectTechnologyBadge
								key={technology}
								technology={technology}
							/>
						))}
					</div>

					<div className="flex flex-wrap gap-3 pt-2">
						<a
							href={project.liveUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-lg bg-theme-primary px-5 py-3 text-sm font-semibold text-theme-button-text transition hover:bg-theme-primary-hover"
						>
							Live Demo
							<ExternalLink size={16} />
						</a>

						<a
							href={project.githubUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 rounded-lg border border-theme-border px-5 py-3 text-sm font-semibold text-theme-foreground transition hover:border-theme-primary hover:text-theme-primary"
						>
							<FaGithub size={17} />
							View Code
						</a>
					</div>
				</section>

				{/* Project Overview */}
				<section className={cardClass}>
					<h2 className={headingClass}>Project Overview</h2>
					<p className="mt-4 leading-7 text-theme-muted">{project.overview}</p>
				</section>

				{/* Key Features */}
				<section className={cardClass}>
					<h2 className={headingClass}>Key Features</h2>

					<div className="mt-5 grid gap-3 sm:grid-cols-2">
						{project.features.map((feature) => (
							<div
								key={feature}
								className="flex items-start gap-3 rounded-xl border border-theme-border p-4"
							>
								<CheckCircle2
									size={18}
									className="mt-0.5 shrink-0 text-theme-primary"
								/>
								<p className="text-sm leading-6 text-theme-muted">{feature}</p>
							</div>
						))}
					</div>
				</section>

				{/* Challenges and Solutions */}
				{project.challengesAndSolutions && (
					<section className={cardClass}>
						<h2 className={headingClass}>Challenges & Solutions</h2>
						<p className="mt-4 leading-7 text-theme-muted">
							{project.challengesAndSolutions}
						</p>
					</section>
				)}

				{/* Demo Credentials */}
				{project.demoCredentials?.length ? (
					<section className={cardClass}>
						<h2 className={headingClass}>Demo Credentials</h2>
						<p className="mb-5 mt-2 text-sm text-theme-muted">
							Use the following accounts to explore different user roles. Click
							an email or password to copy it.
						</p>

						<DemoCredentials credentials={project.demoCredentials} />
					</section>
				) : null}
			</div>
		</main>
	);
}
