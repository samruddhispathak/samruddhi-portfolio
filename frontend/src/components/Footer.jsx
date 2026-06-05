import React from 'react';
import { portfolioData } from '../mock';
import { Mail, Github } from 'lucide-react';

export const Footer = () => {
  const { contact } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12 px-6 lg:px-12">
      <div className="container mx-auto max-w-5xl">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="subheadline text-2xl">
              Samruddhi Pathak
            </h3>
            <p className="body-text text-primary-foreground/80">
              Business Analyst | Data & Workforce Analytics
            </p>
            <p className="body-text text-sm text-primary-foreground/70">
              {contact.location}
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="body-text font-medium text-lg">
              Connect
            </h4>
            <div className="space-y-3">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors duration-200"
              >
                <Mail size={18} />
                <span className="body-text text-sm">{contact.email}</span>
              </a>
              <a
                href={`https://${contact.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect width="4" height="12" x="2" y="9"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
                <span className="body-text text-sm">LinkedIn</span>
              </a>
              <a
                href="https://github.com/samruddhispathak"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-primary-foreground/80 hover:text-accent transition-colors duration-200"
              >
                <Github size={18} />
                <span className="body-text text-sm">GitHub</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20">
          <p className="body-text text-sm text-primary-foreground/60 text-center">
            © {currentYear} Samruddhi Pathak. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};