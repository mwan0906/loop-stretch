for (let i = 1; i <= 20; i++) {
  console.log(`Floofer ${i}`);
}

let userInput = prompt("Guess a number!");
const CORRECT = 25;
while (Number(userInput) !== CORRECT) {
  alert("Oops, try again!");
  userInput = prompt("Guess a number!");
}
alert("Winner!");
