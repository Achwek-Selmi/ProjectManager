import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.html'
})
export class TaskListComponent {
  @Input() tasks: any[] = []; 
  getStatusColor(status: string): string {
    switch (status) {
      case 'Terminé': return 'border-green-500';
      case 'En cours': return 'border-blue-500';
      case 'En attente': return 'border-yellow-500';
      default: return 'border-gray-300';
    }
  }
}