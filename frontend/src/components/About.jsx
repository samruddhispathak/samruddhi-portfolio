import React from 'react';
import { portfolioData } from '../mock';

export const About = () => {
  const { about, education, certifications } = portfolioData;
  const bioParagraphs = about.bio.split('\n\n');

  return (
    <section id="about" className="py-24 md:py-32 px-6 lg:px-12 bg-background">
      <div className="container mx-auto max-w-4xl">
        <h2 className="headline text-4xl md:text-6xl text-primary mb-16">
          About
        </h2>

        <div className="space-y-12">
          <div className="space-y-6">
            {bioParagraphs.map((paragraph, index) => (
              <p key={index} className="body-text text-lg text-foreground/80 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="space-y-8 pt-8">
            <div>
              <h3 className="subheadline text-2xl text-primary mb-6">
                Education
              </h3>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={index} className="border-l-2 border-secondary pl-6 space-y-1">
                    <p className="body-text font-medium text-primary">
                      {edu.degree}
                    </p>
                    <p className="body-text text-secondary">
                      {edu.institution}
                    </p>
                    <p className="body-text text-sm text-muted-foreground">
                      {edu.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="subheadline text-2xl text-primary mb-6">
                Certifications
              </h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {certifications.map((cert, index) => (
                  <li key={index} className="body-text text-foreground/80 flex items-start">
                    <span className="text-accent mr-2 flex-shrink-0">•</span>
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
