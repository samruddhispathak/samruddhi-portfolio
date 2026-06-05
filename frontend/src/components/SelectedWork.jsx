import React from 'react';
import { portfolioData } from '../mock';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

export const SelectedWork = () => {
  const { selectedWork } = portfolioData;

  return (
    <section id="work" className="py-24 md:py-32 px-6 lg:px-12 bg-muted/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="headline text-4xl md:text-6xl text-primary mb-16">
          Projects
        </h2>

        <div className="grid gap-12">
          {selectedWork.map((project, index) => (
            <Card key={index} className="border-2 border-border hover:border-accent transition-all duration-300 bg-background">
              <CardContent className="p-8 md:p-10 space-y-6">
                <div className="space-y-3">
                  <h3 className="subheadline text-2xl md:text-3xl text-primary">
                    {project.title}
                  </h3>
                  <p className="body-text text-lg text-foreground/80 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="body-text text-sm font-medium text-accent">
                    Impact: {project.impact}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="body-text bg-secondary/10 text-secondary hover:bg-secondary/20 transition-colors duration-200"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

