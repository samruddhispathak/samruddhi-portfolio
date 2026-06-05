import React from 'react';
import { portfolioData } from '../mock';
import { ArrowDown } from 'lucide-react';

export const Hero = () => {
  const { hero } = portfolioData;

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 lg:px-12 pt-20">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="headline text-5xl md:text-7xl lg:text-8xl text-primary leading-tight">
              {hero.name}
            </h1>
            <p className="subheadline text-xl md:text-2xl text-secondary leading-relaxed">
              {hero.headline}
            </p>
          </div>
          
          <div className="pt-4">
            <p className="body-text text-lg md:text-xl text-foreground/80 leading-relaxed max-w-3xl">
              {hero.intro}
            </p>
          </div>

          <div className="pt-8">
            <a
              href="#experience"
              className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-smooth"
            >
              <span className="body-text font-medium">Explore my work</span>
              <ArrowDown size={20} className="animate-bounce" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

