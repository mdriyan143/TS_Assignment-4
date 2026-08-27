//Problem-05: Quiz Score Summary

function getQuizSummary(scores: number[]): { total: number; average: number } {
  let total: number = 0;
  for (let i = 0; i < scores.length; i++) {
    total += scores[i];
  }

  let average: number;
  if (scores.length === 0) {
    average = 0;
  } else {
    average = total / scores.length;
  }

  return { total, average };
}

console.log(getQuizSummary([8, 9, 7, 10]));  // { total: 34, average: 8.5 }
console.log(getQuizSummary([5, 5]));         // { total: 10, average: 5 }
console.log(getQuizSummary([]));             // { total: 0, average: 0 }