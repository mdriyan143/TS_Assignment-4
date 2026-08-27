//Problem-01: Battery Level Status

function getBatteryStatus(percentage: number): string {
  if (percentage <= 20) {
    return "Low";
  } else if (percentage <= 50) {
    return "Medium";
  } else if (percentage <= 90) {
    return "High";
  } else {
    return "Full";
  }
}

console.log(getBatteryStatus(15));  // Low
console.log(getBatteryStatus(45));  // Medium
console.log(getBatteryStatus(80));  // High
console.log(getBatteryStatus(95));  // Full