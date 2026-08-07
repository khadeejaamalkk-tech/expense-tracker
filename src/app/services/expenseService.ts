import { Injectable } from '@angular/core';
import { Expense } from '../models/expense';

@Injectable({
    providedIn:'root'
})
export class ExpenseService {
    expenses: Expense[]=[];
    constructor(){
        this.loadExpenses();
    }
    
       
    getExpenses(): Expense[]{
        return this.expenses;
    }
    addExpense(expense:Expense){
        expense.id=
        this.expenses.length>0
           ? this.expenses[this.expenses.length-1].id + 1
           : 1;
        this.expenses.push({...expense});
       this.saveExpenses(); 
    }
    saveExpenses(){
        localStorage.setItem('expenses',
            JSON.stringify(this.expenses)
        );
    }
    loadExpenses()
    {
        const data=localStorage.getItem('expenses');
        if(data){
            this.expenses=JSON.parse(data);
        }
    }
    updateExpense(id:number,updatedExpense:Expense){
        const index= this.expenses.findIndex(expense=> expense.id===id);
        if(index != -1){
            updatedExpense.id = id;
            this.expenses[index]={...updatedExpense};
            this.saveExpenses();
        }
    }
    deleteExpense(id:number){
       this.expenses= this.expenses.filter(expense=> expense.id != id);
       this.saveExpenses();

        }
        getTotalExpense():number{
            console.log(this.expenses);
            return this.expenses.reduce((total,expense)=> total + expense.amount,
            0);
        }
        getTodayExpense(): number{
            const today = new Date().toISOString().split('T')[0];
            const todayExpenses= this.expenses.filter(
                expense => expense.date === today
            );
            return todayExpenses.reduce(
                (total,expense)=> total + expense.amount,0
            );
        }
        getHighestExpense(): number{
            if(this.expenses.length ==0)
            {
                return 0;
            }
            const amounts= this.expenses.map(expense=>expense.amount);
            return Math.max(...amounts);
        }
        getCategoryExpense(category:string):number{
            const categoryExpense =this.expenses.filter(
                expense =>expense.category==category);
            return categoryExpense.reduce(
                (total,expense)=> total+ expense.amount,0);
        }
        searchExpenses(searchText:string): Expense[]{
            return this.expenses.filter(expense=>
               expense.title.toLocaleLowerCase()
               .includes(searchText.toLocaleLowerCase()));
                
            
        }
        getFilteredExpense(searchText:string,category:string): Expense[]{
        let filteredExpenses=this.expenses;
        if(searchText.trim() !== ''){
        filteredExpenses=filteredExpenses.filter(expense =>
        expense.title
          .toLowerCase()
          .includes(searchText.toLowerCase())
      );
    }
    if(category !=='ALL'){
      filteredExpenses=filteredExpenses.filter(expense =>
        expense.category === category
      );
    }
    return filteredExpenses;
  }
    }
    
    

