//Problem-04: Traffic Light Action

type Light = "red" | "yellow" | "green";

function getTrafficAction(light: Light): string {
  if (light === "red") {
    return "Stop";
  } else if (light === "yellow") {
    return "Slow Down";
  } else {
    return "Go";
  }
}

console.log(getTrafficAction("red"));     // "Stop"
console.log(getTrafficAction("yellow"));  // "Slow Down"
console.log(getTrafficAction("green"));   // "Go"