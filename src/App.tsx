import { BrowserRouter, Route, Routes } from "react-router-dom";

import Reveal from "./components/animations/Reveal";
import Navbar from "./components/layout/Navbar";
import About from "./components/sections/about/About";
import Certificates from "./components/sections/certificates/Certificates";
import Contact from "./components/sections/contact/Contact";
import Experience from "./components/sections/experience/Experience";
import Hero from "./components/sections/hero/Hero";
import ProjectDetails from "./components/sections/projects/ProjectDetails";
import Projects from "./components/sections/projects/Projects";
import Services from "./components/sections/services/Services";
import Skills from "./components/sections/skill/Skills";

function PortfolioHome() {
	return (
		<div className="min-h-screen w-full overflow-x-hidden bg-theme-background text-theme-foreground">
			<Navbar />

			<main>
				{/* Hero Background */}
				<div
					className="relative bg-cover bg-center bg-no-repeat"
					style={{
						backgroundImage: "url('/herobg.png')",
					}}
				>
					<Hero />
				</div>

				<Reveal>
					<About />
				</Reveal>

				<Reveal>
					<Skills />
				</Reveal>

				<Reveal>
					<Projects />
				</Reveal>

				<Reveal>
					<Experience />
				</Reveal>

				<Reveal>
					<Services />
				</Reveal>

				<Reveal>
					<Certificates />
				</Reveal>

				<Reveal>
					<Contact />
				</Reveal>
			</main>
		</div>
	);
}

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<PortfolioHome />} />
				<Route path="/project/:id" element={<ProjectDetails />} />
			</Routes>
		</BrowserRouter>
	);
}
