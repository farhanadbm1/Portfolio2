import { AnimatedSection } from '../layout/AnimatedSection';
import { Mail, Phone, Github, MapPin, ArrowUpRight } from 'lucide-react';

export function Contact() {
  return (
    <AnimatedSection id="contact">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              Let's build something <span className="text-primary italic">together.</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-md">
              Currently open for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
            
            <div className="space-y-6">
              <a 
                href="mailto:farhanajesmin18@gmail.com" 
                className="flex items-center gap-4 group w-fit"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-background transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="text-lg text-white font-medium group-hover:text-primary transition-colors">farhanajesmin18@gmail.com</p>
                </div>
              </a>
              
              <a 
                href="tel:+8801516347649" 
                className="flex items-center gap-4 group w-fit"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:text-background transition-colors">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Phone</p>
                  <p className="text-lg text-white font-medium group-hover:text-primary transition-colors">+880 1516347649</p>
                </div>
              </a>

              <div className="flex items-center gap-4 group w-fit cursor-default">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Location</p>
                  <p className="text-lg text-white font-medium">Khulna, Bangladesh</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full"></div>
            
            <h3 className="text-2xl font-bold text-white mb-8">Connect Online</h3>
            
            <a 
              href="https://github.com/farhanajesmin" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group mb-4"
            >
              <div className="flex items-center gap-4">
                <Github size={28} className="text-white group-hover:text-primary transition-colors" />
                <div>
                  <p className="text-white font-bold text-lg">GitHub</p>
                  <p className="text-sm text-muted-foreground">@farhanajesmin</p>
                </div>
              </div>
              <ArrowUpRight className="text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            
            {/* Optional LinkedIn placeholder - not in prompt but good for layout balance if needed. We'll stick to what was provided though. */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 opacity-50 relative overflow-hidden">
              <div className="absolute inset-0 bg-background/50 flex items-center justify-center backdrop-blur-sm z-10">
                <span className="text-sm font-bold tracking-widest text-white uppercase">More coming soon</span>
              </div>
              <div className="flex items-center gap-4 blur-sm">
                <div className="w-7 h-7 rounded bg-gray-500"></div>
                <div>
                  <p className="text-white font-bold text-lg">LinkedIn</p>
                  <p className="text-sm text-muted-foreground">Farhana Jesmin</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
