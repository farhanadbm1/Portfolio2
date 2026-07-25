import { AnimatedSection } from '../layout/AnimatedSection';
import { ExternalLink, Github } from 'lucide-react';

const PROJECTS = [
  {
    title: "MultiVendor Ecommerce",
    date: "Oct 2024–2025",
    description: "Built a comprehensive platform for local businesses featuring location-based search and flexible delivery management systems.",
    tags: ["ASP.NET Core MVC", "C#", "SQL Server", "Web API"],
    github: "https://github.com/farhanadbm1/MultiVendor.git",
    featured: true
  },
  {
    title: "TrainTrack Training Management",
    date: "Feb–May 2025",
    description: "A complete end-to-end solution for managing training programs with a robust backend and modern interactive frontend.",
    tags: [".NET Core Web API", "React", "Redux", "Next.js"],
    github: "https://github.com/farhanadbm1/TrainTrackFrontend.git",
    githubBackend: "https://github.com/farhanadbm1/TrainTrackAPI.git",
    featured: true
  },
  {
    title: "Hospital Management System",
    date: "Feb–May 2025",
    description: "Backend APIs handling patient records, doctor scheduling, and complex billing systems, integrated with RESTful services.",
    tags: ["ASP.NET Core", "SQL Server", "Web API"],
    github: "https://github.com/farhanadbm1/HospitalMAnagementSystem.git"
  },
  {
    title: "Stock Market API",
    date: "Jan–Jun 2025",
    description: "A robust stock management API built with Entity Framework Core, fully documented using Swagger for easy consumption.",
    tags: ["ASP.NET Core", "EF Core", "Swagger"],
    github: "https://github.com/farhanadbm1/Stock-Market.git"
  },
  {
    title: "OCR Mobile App",
    date: "Sep–Dec 2022",
    description: "Mobile application capable of accurate text recognition from images leveraging Google's ML Kit.",
    tags: ["Java", "Google ML Kit"],
    github: "https://github.com/farhanadbm1/OCR-google-ML-kit-.git"
  },
  {
    title: "Safe Deposit System",
    date: "May–Jun 2023",
    description: "Secure banking deposit management system built for reliability and precise financial tracking.",
    tags: ["PHP", "MySQL", "XAMPP"],
    github: "https://github.com/farhanadbm1/Safe-Deposite-System.git"
  },
  {
    title: "E-Commerce Website",
    date: "Mar–Jun 2022",
    description: "Full e-commerce website with product listings and integrated payment system built on WordPress.",
    tags: ["WordPress"],
    github: "https://github.com/farhanadbm1/Ecommerce--wordpress.git"
  },
  {
    title: "Travel Guide Web App",
    date: "Apr–Jul 2022",
    description: "Tourist guide website for Bangladesh helping visitors discover destinations using a dynamic web stack.",
    tags: ["HTML", "CSS", "PHP", "MySQL"],
    github: "https://github.com/farhanadbm1/Travel-Guide.git"
  },
  {
    title: "Portfolio Website",
    date: "Nov 2023",
    description: "Personal portfolio with an authentication system showcasing projects and skills.",
    tags: ["HTML", "CSS", "JavaScript", "MySQL"],
    github: "https://github.com/farhanadbm1/Portfolio.git"
  }
];

export function Projects() {
  return (
    <AnimatedSection id="projects">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Selected Work</h2>
        <p className="text-muted-foreground text-lg mb-12 max-w-2xl">
          A collection of projects showcasing my ability to architect backend systems and build cohesive full-stack applications.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <div 
              key={idx} 
              className={`group flex flex-col justify-between p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors ${
                project.featured ? 'md:col-span-2 lg:col-span-2 bg-white/[0.07]' : ''
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                    {project.date}
                  </div>
                  <div className="flex gap-2">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-white transition-colors" aria-label="View on GitHub">
                      <Github size={20} />
                    </a>
                    {project.githubBackend && (
                      <a href={project.githubBackend} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-white transition-colors text-xs font-mono flex items-center gap-1" aria-label="View Backend on GitHub">
                        <Github size={16} />
                        <span>API</span>
                      </a>
                    )}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {project.description}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs font-medium text-white/70 bg-white/5 px-2.5 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
