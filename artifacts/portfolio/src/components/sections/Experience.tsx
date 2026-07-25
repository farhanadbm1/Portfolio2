import { AnimatedSection } from '../layout/AnimatedSection';
import { Briefcase, Calendar } from 'lucide-react';

export function Experience() {
  return (
    <AnimatedSection id="experience" className="bg-white/2 border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-12 flex items-center gap-4">
            <span className="text-primary">/</span> Experience
          </h2>

          <div className="relative border-l border-white/10 pl-8 pb-8">
            <div className="absolute w-4 h-4 bg-primary rounded-full -left-[9px] top-1 shadow-[0_0_15px_rgba(0,240,255,0.5)]"></div>
            
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
              <h3 className="text-2xl font-bold text-white">Software Development Intern</h3>
              <span className="hidden md:block text-white/20">•</span>
              <span className="text-lg text-primary font-medium">Bytecode Limited (Dhaka)</span>
            </div>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6 font-mono">
              <Calendar size={14} />
              <span>Feb 2025 – May 2025</span>
            </div>

            <ul className="space-y-4 text-gray-300">
              <li className="flex gap-3">
                <span className="text-primary mt-1">▹</span>
                <span>Developed and maintained RESTful APIs using ASP.NET Core and Entity Framework Core, ensuring robust data delivery and system reliability.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1">▹</span>
                <span>Collaborated closely with frontend developers to seamlessly integrate APIs into modern user interfaces.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1">▹</span>
                <span>Participated actively in Agile sprint planning, stand-ups, and feature delivery cycles.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary mt-1">▹</span>
                <span>Worked with SQL Server for database design, writing complex queries, and optimizing data retrieval performance.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
