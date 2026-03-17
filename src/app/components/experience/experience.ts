import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  imports: [],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class Experience {
  jobs = [
    {
      id: 1,
      title: 'Software Engineer',
      company: 'EPAM Systems',
      date: 'Since March 2025',
      duties: [
        'Contributed to an Enterprise Data Management (EDM) platform, delivering scalable, enterprise-grade features.',
        'Improved development velocity by 40% using AI-assisted tools (GitHub Copilot).',
        'Applied OOP and design patterns to build clean, maintainable code, reducing defects by 50%.',
        'Optimized performance through tuning and code refactoring, improving response times by 30%.',
        'Mentored junior engineers on best practices and AI-driven development, increasing team productivity.'
      ]
    },
    {
      id: 2,
      title: 'Senior Software Engineer',
      company: 'Melento',
      date: 'Aug 2021 - Mar 2025',
      duties: [
        'Built high-performance frontend applications using Angular, React, and JavaScript.',
        'Integrated REST APIs to improve data handling and system performance by 20%.',
        'Implemented microfrontend architecture, enabling modular scalability and reducing deployment dependencies by 35%-45%.',
        'Leveraged Webpack and npm for build automation and dependency management, accelerating development cycles by 40%.'
      ]
    }
  ];
}
