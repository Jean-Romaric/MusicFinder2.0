"use client";

import { useState, useEffect } from 'react';
import { Mail, ExternalLink, Code2, Server, Database } from 'lucide-react';

// --- 1. COMPOSANTS POUR LES ICONES (Fix pour l'erreur d'import) ---
const IconGithub = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
);

const IconLinkedin = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

// --- 2. DONNÉES ---
const projectsData = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Plateforme complète avec authentification, paiement Stripe et tableau de bord admin.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "SaaS Dashboard Analytics",
    description: "Visualisation de données en temps réel avec WebSockets et graphiques interactifs.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Python", "FastAPI", "PostgreSQL"],
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "Social Media App",
    description: "Réseau social avec fonctionnalités temps réel, notifications et gestion d'images.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Vue.js", "Laravel", "MySQL", "Redis"],
    link: "#",
    github: "#"
  },
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Plateforme complète avec authentification, paiement Stripe et tableau de bord admin.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "SaaS Dashboard Analytics",
    description: "Visualisation de données en temps réel avec WebSockets et graphiques interactifs.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Python", "FastAPI", "PostgreSQL"],
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "Social Media App",
    description: "Réseau social avec fonctionnalités temps réel, notifications et gestion d'images.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Vue.js", "Laravel", "MySQL", "Redis"],
    link: "#",
    github: "#"
  }, 
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Plateforme complète avec authentification, paiement Stripe et tableau de bord admin.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Next.js", "Node.js", "MongoDB", "Stripe"],
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "SaaS Dashboard Analytics",
    description: "Visualisation de données en temps réel avec WebSockets et graphiques interactifs.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["React", "Python", "FastAPI", "PostgreSQL"],
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "Social Media App",
    description: "Réseau social avec fonctionnalités temps réel, notifications et gestion d'images.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    tags: ["Vue.js", "Laravel", "MySQL", "Redis"],
    link: "#",
    github: "#"
  }
];

const skills = [
  { name: "Frontend", icon: Code2, techs: ["React", "Next.js", "TypeScript", "Tailwind"] },
  { name: "Backend", icon: Server, techs: ["Node.js", "Python", "GraphQL", "REST API"] },
  { name: "Database", icon: Database, techs: ["PostgreSQL", "MongoDB", "Redis", "Prisma"] },
];

// --- 3. COMPOSANT ANIMATION FOND ---
// C'est ici que la magie opère : des orbes flottants en CSS pur
const AnimatedBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
    <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
    <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
    <div className="absolute -bottom-32 left-20 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
    
    {/* Grille stylisée (optionnel) */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
  </div>
);

// --- 4. COMPOSANTS UI ---

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
    <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold text-white">
        <span className="text-indigo-500">&lt;</span>Dev<span className="text-indigo-500">/&gt;</span>
      </div>
      <div className="hidden md:flex space-x-8 text-gray-300">
        <a href="#accueil" className="hover:text-white transition-colors">Accueil</a>
        <a href="#projets" className="hover:text-white transition-colors">Projets</a>
        <a href="#competences" className="hover:text-white transition-colors">Stack</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </div>
      <a 
        href="/cv.pdf" 
        className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-all duration-300 hover:scale-105"
      >
        Mon CV
      </a>
    </div>
  </nav>
);

const HeroSection = () => (
  <section id="accueil" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
    {/* On place le fond animé ICI */}
    <AnimatedBackground />
    
    <div className="max-w-6xl mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">
      <div className="animate-fade-in-up"> 
        <p className="text-indigo-400 font-mono mb-4">Bonjour, je suis</p>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
          Jean Dupont
        </h1>
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-400 mb-6">
          Développeur Fullstack
        </h2>
        <p className="text-gray-400 text-lg mb-8 max-w-lg">
          Je crée des applications web robustes et modernes. De la conception de l&apos;API à l&apos;interface utilisateur, 
          je construis des solutions complètes et performantes.
        </p>
        <div className="flex space-x-4">
          <a 
            href="#projets" 
            className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-1"
          >
            Voir mes projets <ExternalLink size={18} />
          </a>
          <a 
            href="#contact" 
            className="border border-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 hover:border-gray-500 transition-all duration-300"
          >
            Contact
          </a>
        </div>
      </div>
      
      <div className="hidden md:block relative">
        {/* Halo de lumière derrière la photo/avatar */}
        <div className="absolute inset-0 bg-indigo-500/30 rounded-full blur-3xl scale-75 animate-pulse"></div>
        <div className="relative z-10 w-72 h-72 mx-auto bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 flex items-center justify-center border border-white/10">
           <div className="text-white text-8xl font-bold opacity-20">JD</div>
        </div>
      </div>
    </div>
  </section>
);

const ProjectsSection = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setProjects(projectsData);
    }, 500);
  }, []);

  return (
    <section id="projets" className="py-20 bg-gray-900 relative">
      {/* Un peu de fond animé aussi sur les projets, mais plus discret */}
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600 rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 z-10 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Projets Sélectionnés</h2>
          <div className="w-24 h-1 bg-indigo-500 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-800/50 border border-gray-700 rounded-xl overflow-hidden group hover:border-indigo-500 transition-all duration-300 hover:-translate-y-2 backdrop-blur-sm"
            >
              <div className="relative overflow-hidden h-48">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-900 text-indigo-300 text-xs rounded-full border border-indigo-800">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center border-t border-gray-700 pt-4 mt-4">
                  <a href={project.github} className="text-gray-400 hover:text-white flex items-center gap-2 transition-colors">
                    <IconGithub /> Code
                  </a>
                  <a href={project.link} className="text-indigo-400 hover:text-indigo-300 flex items-center gap-2 transition-colors">
                    Voir le site <ExternalLink size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SkillsSection = () => (
  <section id="competences" className="py-20 bg-gray-950 relative">
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4">Ma Stack Technique</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">Une approche complète pour construire des produits numériques, du backend au frontend.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {skills.map((category) => (
          <div 
            key={category.name}
            className="bg-gray-900 p-8 rounded-xl border border-gray-800 hover:border-indigo-500 transition-all duration-300 group hover:-translate-y-1"
          >
            <div className="w-12 h-12 bg-indigo-500/10 rounded-lg flex items-center justify-center mb-6 text-indigo-500 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
              <category.icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-4">{category.name}</h3>
            <div className="space-y-2">
              {category.techs.map(tech => (
                <div key={tech} className="flex items-center text-gray-400">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full mr-3"></div>
                  {tech}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ContactSection = () => (
  <section id="contact" className="py-20 bg-gray-900 border-t border-gray-800 relative overflow-hidden">
    {/* Fond animé pour le contact */}
    <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-indigo-600 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
    </div>

    <div className="max-w-4xl mx-auto px-6 text-center z-10 relative">
      <h2 className="text-4xl font-bold text-white mb-4">Travaillons ensemble</h2>
      <p className="text-gray-400 mb-8">Je suis actuellement ouvert aux opportunités Fullstack. N&apos;hésitez pas à me contacter.</p>
      
      <a 
        href="mailto:jean.dupont@email.com"
        className="inline-block bg-indigo-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-all duration-300 mb-8 hover:scale-105 shadow-lg shadow-indigo-500/30"
      >
        <span className="flex items-center gap-2 justify-center">
          <Mail size={20} /> jean.dupont@email.com
        </span>
      </a>

      <div className="flex justify-center space-x-6 mt-8">
        <a href="#" className="text-gray-500 hover:text-white transition-colors hover:scale-110 transform duration-300"><IconGithub /></a>
        <a href="#" className="text-gray-500 hover:text-white transition-colors hover:scale-110 transform duration-300"><IconLinkedin /></a>
      </div>
    </div>
  </section>
);

// --- 5. PAGE PRINCIPALE ---
export default function Home() {
  return (
    <main className="bg-gray-950 text-white font-sans relative">
      <Navbar />
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
      
      <footer className="bg-gray-950 border-t border-gray-800 py-6 text-center text-gray-500 text-sm z-10 relative">
        © {new Date().getFullYear()} Jean Dupont. Crafted with Next.js & Tailwind.
      </footer>

      {/* Styles CSS pour l'animation 'blob' */}
      <style jsx global>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </main>
  );
}