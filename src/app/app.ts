import { Component } from '@angular/core';
import { ProjectListComponent } from './components/project-list/project-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProjectListComponent],
  templateUrl: './app.html'
})
export class AppComponent {}