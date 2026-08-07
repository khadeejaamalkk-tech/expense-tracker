import { Component, signal } from '@angular/core';
import { ExpenseComponent } from './components/expense/expense';

@Component({
  selector: 'app-root',
  imports: [ExpenseComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('expense-tracker');
}
