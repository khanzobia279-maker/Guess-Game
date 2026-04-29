let luckyNumber = 7;
let message = document.getElementById("message");

function checkGuess() {
  let guessInput = document.getElementById("guessInput");
  let guess = Number(guessInput.value);

  if (guess === luckyNumber) {
    message.innerHTML =
      "🎉 Congratulations! You guessed the lucky number! (Your guess: " +  guess + ")";
  }
   else if (guess < luckyNumber) {
    message.innerHTML = "📈 Too low! Try again. (Your guess: " + guess + ")";
  } 
  else if (guess > luckyNumber) {
    message.innerHTML = "📉 Too high! Try again. (Your guess: " + guess + ")";
  } 
}
// for reset the game use of reset function will help in reseting the value to 0
       
function resetGame() {
       
  document.getElementById("guessInput").value = ""; 

  message.innerHTML = "";
}
