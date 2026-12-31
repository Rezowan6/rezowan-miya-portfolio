export interface DemoCredential {
	role: string;
	email: string;
	password: string;
}

export interface Project {
	id: string;
	title: string;
	description: string;
	overview: string;
	image: string;
	gallery?: string[];
	technologies: string[];
	features: string[];
	challengesAndSolutions?: string;
	demoCredentials?: DemoCredential[];
	liveUrl: string;
	githubUrl: string;
	featured?: boolean;
}

export const projects: Project[] = [
	{
		id: "mess-management-system",
		title: "Mess Management System",
		description:
			"A production-oriented multi-tenant SaaS platform designed to simplify mess management, meal planning, member management, expenses, subscriptions and daily operations.",
		overview:
			"Smart Mess Management System is a multi-tenant SaaS application that helps manage mess operations from a centralized platform. It includes member management, meal tracking, expenses, deposits, monthly settlement, subscription management and role-based access control.",
		image: "/projects/mess-management.png",
		gallery: ["/projects/mess-management.png"],
		technologies: [
			"React",
			"TypeScript",
			"Tailwind CSS",
			"Node.js",
			"Express.js",
			"Sequelize",
			"MySQL",
			"REST API",
			"PWA",
		],
		features: [
			"Multi-tenant SaaS architecture",
			"Authentication and authorization",
			"Role-based access control",
			"Meal management and preferences",
			"Expense and deposit management",
			"Monthly calculation and settlement",
			"Subscription and feature management",
			"Scheduled meal request generation",
			"Notification management",
			"Progressive Web App support",
		],
		challengesAndSolutions:
			"Managing tenant isolation, role-based permissions and financial consistency was challenging. These were addressed through server-side authorization, structured database relationships, transaction-based operations and scheduled background jobs.",
		demoCredentials: [
			{
				role: "Admin",
				email: "rezowan@gmail.com",
				password: "@rezowan123",
			},
			{
				role: "Manager",
				email: "maruf1@gmail.com",
				password: "@maruf123",
			},
			{
				role: "CurrentBillManager",
				email: "tamim@gmail.com",
				password: "@tamim123",
			},
			{
				role: "Member",
				email: "sojib@gmail.com",
				password: "@sojib123",
			},
		],
		liveUrl: "https://smart-mess-hkec.onrender.com",
		githubUrl: "https://github.com/Rezowan6/Mess",
		featured: true,
	},

	// {
	// 	id: "portfolio-website",
	// 	title: "Developer Portfolio",
	// 	description:
	// 		"A modern responsive developer portfolio built to showcase my technical skills, projects, experience and professional services.",
	// 	image: "/projects/portfolio.png",
	// 	technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
	// 	features: [
	// 		"Dark and Light mode",
	// 		"Responsive design",
	// 		"Reusable components",
	// 		"Modern UI architecture",
	// 		"SEO friendly structure",
	// 	],
	// 	liveUrl: "https://smart-mess-o0f7.onrender.com",
	// 	githubUrl: "https://github.com/Rezowan6/Mess",
	// },
];
