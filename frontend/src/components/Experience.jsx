import React from 'react';
import { portfolioData } from '../mock';
import { Calendar, MapPin } from 'lucide-react';

export const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-24 md:py-32 px-6 lg:px-12 bg-background">
      <div className="container mx-auto max-w-4xl">
        <h2 className="headline text-4xl md:text-6xl text-primary mb-16">
          Experience
        </h2>

        <div className="space-y-12">
          {experience.map((exp, index) => (
            <div key={index} className="border-l-2 border-accent pl-8 space-y-4">
              <div className="space-y-2">
                <h3 className="subheadline text-2xl md:text-3xl text-primary">
                  {exp.role}
                </h3>
                <p className="body-text text-lg text-secondary font-medium">
                  {exp.company}
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <Calendar size={16} />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-2">
                    <MapPin size={16} />
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 pt-4">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx} className="body-text text-foreground/80 leading-relaxed flex">
                    <span className="text-accent mr-3 flex-shrink-0">•</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

