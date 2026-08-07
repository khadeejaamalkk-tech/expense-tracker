import { Component } from '@angular/core';
import { ExpenseService } from '../../services/expenseService';
import { Expense } from '../../models/expense';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-expense',
  imports: [FormsModule,CommonModule],
  templateUrl: './expense.html',
  styleUrl: './expense.css',
})
export class ExpenseComponent {
  expenses: Expense[]=[];
  constructor(private expenseService: ExpenseService){
    this.expenses=this.expenseService.getExpenses();
  }
  
newExpense: Expense = {
  id: 0,
  title: '',
  amount: 0,
  category: '',
  date: '',
  paymentMode: '',
  description: ''
};
addExpense(){
  if(this.newExpense.title.trim()===''){
    alert("please enter a title");
    return;
  }
  this.expenseService.addExpense({...this.newExpense});
  this.newExpense={
    id:0,
    title:'',
    amount:0,
    category:'',
    date:'',
    paymentMode:'',
    description:''
  };
}
isEditing :boolean=false;
editingExpenseId:number | null=null;
editExpense(expense:Expense){
  this.isEditing=true;
  this.editingExpenseId=expense.id;
  this.newExpense={...expense};
}
updateExpense(){
  if(this.editingExpenseId!== null){
    this.expenseService.updateExpense(
      this.editingExpenseId,
      this.newExpense
    );
    this.expenses=this.expenseService.getExpenses();
    this.isEditing=false;
    this.editingExpenseId=null;
    this.newExpense={
      id:0,
      title:'',
    amount:0,
    category:'',
    date:'',
    paymentMode:'',
    description:''
      
    }
  }
}
deleteExpense(id:number){
  this.expenseService.deleteExpense(id);
  this.expenses=this.expenseService.getExpenses();
}
cancelEdit(){
  this.isEditing=false;
  this.editingExpenseId=null;
   this.newExpense={
      id:0,
      title:'',
    amount:0,
    category:'',
    date:'',
    paymentMode:'',
    description:''

}

  }
  getTotalExpense(): number{
    return this.expenseService.getTotalExpense();
  }
  getTodayExpense(): number{
    return this.expenseService.getTodayExpense();
  }
  getHighestExpense(): number{
    return this.expenseService.getHighestExpense();
  }
  getCategoryExpense(category:string): number{
    return this.expenseService.getCategoryExpense(category);
  }
  searchText: string = '';
  selectedCategory:string='ALL';
  getFilteredExpense(): Expense[]{
    return this.expenseService.getFilteredExpense(
     this.searchText,
     this.selectedCategory
        );
  }
  
}

