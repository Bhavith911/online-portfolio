import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  skills = [
    'Angular',
    'React',
    'JavaScript (ES6+) / TypeScript',
    'HTML5 / CSS3 / SASS',
    'NgRx / Redux / RxJS',
    'Webpack / Vite',
    'Node.js / Golang',
    'MongoDB / SQL'
  ];
}
