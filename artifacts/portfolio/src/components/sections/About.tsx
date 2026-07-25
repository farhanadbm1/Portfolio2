import { AnimatedSection } from '../layout/AnimatedSection';
import { Terminal, Database, Code2 } from 'lucide-react';

export function About() {
  return (
    <AnimatedSection id="about" className="bg-white/2 border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
              Engineering with <span className="text-primary italic">purpose.</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              I am a Computer Science graduate from Bangladesh with hands-on experience building full-stack web applications. My sweet spot is working across the stack — from designing normalized SQL databases and crafting RESTful APIs with ASP.NET Core, to building dynamic, responsive interfaces using React and Next.js.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              I'm passionate about modern web technologies, AI-powered applications, and rapidly learning new frameworks to deliver production-ready features within Agile teams.
            </p>
            
            <div className="flex gap-6 items-center">
              <div>
                <p className="text-3xl font-display font-bold text-white">3.40</p>
                <p className="text-sm text-muted-foreground">BSc CGPA</p>
              </div>
              <div className="w-px h-12 bg-white/10"></div>
              <div>
                <p className="text-3xl font-display font-bold text-white">Khulna</p>
                <p className="text-sm text-muted-foreground">Location</p>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl md:translate-y-12">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6">
                <Terminal className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Backend Architecture</h3>
              <p className="text-muted-foreground">Building scalable RESTful APIs with ASP.NET Core, MVC, and Entity Framework Core.</p>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center mb-6">
                <Code2 className="text-indigo-400" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Frontend Development</h3>
              <p className="text-muted-foreground">Crafting responsive, interactive UIs using React, Next.js, and modern CSS frameworks.</p>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-8 rounded-2xl md:col-span-2 md:translate-y-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-6">
                <Database className="text-purple-400" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Database Design</h3>
              <p className="text-muted-foreground">Designing, optimizing, and managing relational databases with SQL Server and MySQL to ensure data integrity and performance.</p>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
