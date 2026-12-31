import type { LucideIcon } from "lucide-react";
import { Database, GitBranch, Monitor, Server, Settings } from "lucide-react";
import type { IconType } from "react-icons";
import { FaGitAlt, FaGithub } from "react-icons/fa";
import {
	SiAuth0,
	SiAxios,
	SiBiome,
	SiBootstrap,
	SiBun,
	SiCloudinary,
	SiCss,
	SiDrizzle,
	SiEslint,
	SiExpress,
	SiHtml5,
	SiJavascript,
	SiKeycloak,
	SiMongodb,
	SiMongoose,
	SiMysql,
	SiNetlify,
	SiNodedotjs,
	SiNpm,
	SiOpenapiinitiative,
	SiPostgresql,
	SiPrettier,
	SiPwa,
	SiRailway,
	SiReact,
	SiRender,
	SiSequelize,
	SiTailwindcss,
	SiTypescript,
	SiVite,
} from "react-icons/si";

export interface Skill {
	name: string;
	icon: LucideIcon | IconType;
	color?: string;
}

export interface SkillCategory {
	title: string;
	description: string;
	icon: LucideIcon | IconType;
	skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
	{
		title: "Frontend",
		description: "Building modern, responsive and user-focused interfaces.",
		icon: Monitor,
		skills: [
			{
				name: "React",
				icon: SiReact,
				color: "#61DAFB",
			},
			{
				name: "TypeScript",
				icon: SiTypescript,
				color: "#3178C6",
			},
			{
				name: "JavaScript",
				icon: SiJavascript,
				color: "#F7DF1E",
			},
			{
				name: "Tailwind CSS",
				icon: SiTailwindcss,
				color: "#06B6D4",
			},
			{
				name: "Bootstrap CSS",
				icon: SiBootstrap,
				color: "#7952B3",
			},
			{
				name: "HTML5",
				icon: SiHtml5,
				color: "#E34F26",
			},
			{
				name: "CSS3",
				icon: SiCss,
				color: "#1572B6",
			},
		],
	},
	{
		title: "Backend",
		description: "Developing scalable APIs and reliable server-side systems.",
		icon: Server,
		skills: [
			{
				name: "Node.js",
				icon: SiNodedotjs,
				color: "#59A946",
			},
			{
				name: "Express.js",
				icon: SiExpress,
				color: "#68A063",
			},
			{
				name: "REST API",
				icon: SiOpenapiinitiative,
				color: "#6BA539",
			},
			{
				name: "Axios",
				icon: SiAxios,
				color: "#5A29E4",
			},
			{
				name: "Authentication",
				icon: SiKeycloak,
				color: "#4D4D4D",
			},
			{
				name: "Authorization",
				icon: SiAuth0,
				color: "#EB5424",
			},
		],
	},
	{
		title: "Database",
		description: "Designing and managing structured application data.",
		icon: Database,
		skills: [
			{
				name: "MySQL",
				icon: SiMysql,
				color: "#4479A1",
			},
			{
				name: "Sequelize",
				icon: SiSequelize,
				color: "#52B0E7",
			},
			{
				name: "Database Design",
				icon: Database,
				color: "#64748B",
			},
			{
				name: "Relationships",
				icon: GitBranch,
				color: "#16A34A",
			},
			{
				name: "MongoDB",
				icon: SiMongodb,
				color: "#47A248",
			},
			{
				name: "Mongoose",
				icon: SiMongoose,
				color: "#880000",
			},
			{
				name: "PostgreSQL",
				icon: SiPostgresql,
				color: "#4169E1",
			},
			{
				name: "Drizzle ORM",
				icon: SiDrizzle,
				color: "#C5F74F",
			},
		],
	},
	{
		title: "Tools & Deployment",
		description: "Using modern tools to build, manage and deploy applications.",
		icon: Settings,
		skills: [
			{
				name: "Git",
				icon: FaGitAlt,
				color: "#F05032",
			},
			{
				name: "GitHub",
				icon: FaGithub,
				color: "#F0F6FC",
			},
			{
				name: "Vite",
				icon: SiVite,
				color: "#646CFF",
			},
			{
				name: "Railway",
				icon: SiRailway,
				color: "#F7F7F8",
			},
			{
				name: "PWA",
				icon: SiPwa,
				color: "#5A0FC8",
			},
			{
				name: "Cloudinary",
				icon: SiCloudinary,
				color: "#3448C5",
			},
			{
				name: "NPM",
				icon: SiNpm,
				color: "#CB3837",
			},
			{
				name: "Bun",
				icon: SiBun,
				color: "#FBF0DF",
			},
			{
				name: "ESLint",
				icon: SiEslint,
				color: "#4B32C3",
			},
			{
				name: "Prettier",
				icon: SiPrettier,
				color: "#F7B93E",
			},
			{
				name: "Biome",
				icon: SiBiome,
				color: "#60A5FA",
			},
			{
				name: "Render",
				icon: SiRender,
				color: "#46E3B7",
			},
			{
				name: "Netlify",
				icon: SiNetlify,
				color: "#00C7B7",
			},
		],
	},
];
