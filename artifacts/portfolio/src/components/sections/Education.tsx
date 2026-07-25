import { AnimatedSection } from '../layout/AnimatedSection';
import { GraduationCap } from 'lucide-react';

const EDUCATION = [
  {
    degree: "MSc in Computer Science and Engineering",
    school: "Khulna University",
    date: "Present",
    grade: ""
  },
  {
    degree: "BSc in Computer Science and Engineering",
    school: "Jashore University of Science and Technology",
    date: "Graduated",
    grade: "CGPA: 3.40"
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    school: "Nawan Fayjunnes Govt. College",
    date: "Completed",
    grade: "GPA: 4.00"
  },
  {
    degree: "Secondary School Certificate (SSC)",
    school: "Danbir Haji Mohammad Mohsin Secondary School",
    date: "Completed",
    grade: "GPA: 5.00"
  }
];

export function Education() {
  return (
    <AnimatedSection id="education" className="bg-white/2 border-y border-white/5">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-12 text-center">
          Academic Background
        </h2>

        <div className="space-y-6">
          {EDUCATION.map((item, idx) => (
            <div 
              key={idx}
              className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="mt-1 p-2 rounded-lg bg-primary/20 text-primary">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{item.degree}</h3>
                  <p className="text-muted-foreground">{item.school}</p>
                </div>
              </div>
              
              <div className="mt-4 md:mt-0 flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center w-full md:w-auto ml-14 md:ml-0 gap-2 md:gap-1">
                <span className="text-sm font-mono text-gray-400 bg-white/5 px-3 py-1 rounded-full">
                  {item.date}
                </span>
                {item.grade && (
                  <span className="text-primary font-medium">
                    {item.grade}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
