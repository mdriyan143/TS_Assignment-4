//Problem-03: Weekly Expense Tracker

function calculateWeeklyTotal(expenses: number[]): number {
  return expenses.reduce((total, expense) => total + expense, 0);
}

console.log(calculateWeeklyTotal([200, 450, 100]));  // 750
console.log(calculateWeeklyTotal([1000, 250]));      // 1250
console.log(calculateWeeklyTotal([]));                // 0
