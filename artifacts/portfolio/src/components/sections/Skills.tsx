import { AnimatedSection } from '../layout/AnimatedSection';
import { motion } from 'framer-motion';

const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    skills: ['C#', 'Java', 'C++', 'C'],
    color: 'from-blue-500 to-cyan-400'
  },
  {
    title: 'Web & Frontend',
    skills: ['React', 'Next.js', 'HTML/CSS', 'JavaScript', 'AngularJS'],
    color: 'from-emerald-400 to-teal-400'
  },
  {
    title: 'Backend Frameworks',
    skills: ['ASP.NET Core', '.NET Core', 'MVC', 'Web API', 'Entity Framework Core'],
    color: 'from-indigo-500 to-purple-400'
  },
  {
    title: 'Databases & Tools',
    skills: ['SQL Server', 'MySQL', 'Git & GitHub', 'Swagger'],
    color: 'from-orange-400 to-rose-400'
  },
  {
    title: 'Soft Skills',
    skills: ['Problem-solving', 'Fast learner', 'Adaptability', 'Time management', 'Critical thinking'],
    color: 'from-neutral-400 to-neutral-500'
  }
];

export function Skills() {
  return (
    <AnimatedSection id="skills">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">Technical Arsenal</h2>
          <p className="text-muted-foreground text-lg">
            A comprehensive toolkit spanning from robust backend systems to dynamic frontend interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className={`p-6 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden group ${idx === SKILL_CATEGORIES.length - 1 ? 'md:col-span-2 lg:col-span-1' : ''}`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${category.color} opacity-5 blur-3xl group-hover:opacity-10 transition-opacity`}></div>
              
              <h3 className="text-xl font-bold text-white mb-6 relative z-10">{category.title}</h3>
              <div className="flex flex-wrap gap-2 relative z-10">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-3 py-1.5 rounded-md bg-white/5 border border-white/10 text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
