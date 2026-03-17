import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects {
  projects = [
    {
      id: 1,
      title: 'Enterprise Data Management (EDM)',
      description: 'Delivered scalable, enterprise-grade EDM features with advanced data mastering; boosted development efficiency by using AI-assisted tools.',
      tech: ['Angular', 'RxJS', 'Sauce-UI', 'Kendo-UI'],
      github: '#',
      external: '#',
      color: 'linear-gradient(135deg, rgba(69, 162, 158, 0.2) 0%, rgba(31, 40, 51, 0.8) 100%)'
    },
    {
      id: 2,
      title: 'Client Onboarding & Billing Platform',
      description: 'Built a React platform with SOLID principles & design patterns; resolved critical bugs, achieving 100% on-time issue resolution.',
      tech: ['React', 'Webpack', 'REST APIs'],
      github: '#',
      external: '#',
      color: 'linear-gradient(135deg, rgba(102, 252, 241, 0.15) 0%, rgba(11, 12, 16, 0.9) 100%)'
    },
    {
      id: 3,
      title: 'Message Communication Platform',
      description: 'Developed a real-time messaging platform with an interactive UI; ensured high performance using reusable components and unit tests.',
      tech: ['Angular', 'WebSockets', 'NgRx'],
      github: '#',
      external: '#',
      color: 'linear-gradient(135deg, rgba(197, 198, 199, 0.1) 0%, rgba(31, 40, 51, 0.9) 100%)'
    }
  ];
}
