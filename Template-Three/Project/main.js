// Letters 
const letters = "abcdefghijklmnopqrstuvwxyz";

// Get Array From Letters
let lettersArray = Array.from(letters);

// Select Letters Container 
let lettersContainers = document.querySelector(".letters");

// Generate Letters
lettersArray.forEach(letter => {

    // Create Span
    let span = document.createElement("span");

    // create Letter Text Node
    let theLetter = document.createTextNode(letter)

    // Append The Letter To Span
    span.appendChild(theLetter);

    // Add Class On Span
    span.className = 'letter-box';

    // Append Span To The Letters Container 
    lettersContainers.appendChild(span);
});

// Object Of Words + Categories
const words = {
    progrmming: ["php", "javascript", "go", "scala", "fortran", "r", "mysql", "python"],
    movies: ["Prestige", "Inception", "Parasite", "Interstellar", "Whiplash", "Memento", "Coco", "Up"],
    people: ["Albert Einstein", "Hitchcock", "Alexander", "Cleopatra", "Mahatma Ghandi"],
    countries: ["Syria", "Palestine", "Yemen", "Egypt", "Bahrain", "Qatar"]
}

// Get Random Property

let allkeys = Object.keys(words);
// console.log(allkeys);

// Random Number Depend On Keys Length
let randomPropNumber = Math.floor(Math.random() * allkeys.length);

// Category
let randomPropName = allkeys[randomPropNumber];

// Category Words
let randomPropValue = words[randomPropName];

// Random Number Depend On Words
let randomValueNumber = Math.floor(Math.random() * randomPropValue.length);

// The Chosen Word
let randomValueValue = randomPropValue[randomValueNumber];

// console.log(randomPropNumber);
// console.log(randomPropName);
// console.log(words["people"]);
// console.log(randomPropValue);
// console.log(randomValueNumber);
// console.log(randomValueValue);

// Set Category Info
document.querySelector(".game-info .category span").innerHTML = randomPropName;

// Select Letters Guess Element
let lettersGuessContainer = document.querySelector(".letters-guess");

// Convert Chosen Word To Array
let lettersAndSpace = Array.from(randomValueValue);

// console.log(randomValueValue);
// console.log(lettersAndSpace);

// Create Spans Depend On Word
lettersAndSpace.forEach(letter => {

    // Create Empty Span
    let emptySpan = document.createElement("span");

    // If Letter Is Space
    if (letter === ' ') {

        emptySpan.className = 'with-space';

    }

    // Append Spans To The Letters Guess Container
    lettersGuessContainer.appendChild(emptySpan);

});

// Select Guess Spans
let guessSpan = document.querySelectorAll('.letters-guess span');

// Set Wrong Attempts
let wrongAttempts = 0;

// Select The Draw Element
let theDraw = document.querySelector(".hangman-draw");

// Handle Clicking On Letters
document.addEventListener("click", (e) => {

    // Set The Chose Status 
    let theStatus = false;

    if (e.target.className === 'letter-box') {

        e.target.classList.add("clicked");

        // Get Clicked Letter
        let theClickedLetter = e.target.innerHTML.toLowerCase();

        // console.log(theClickedLetter);
        // console.log(lettersAndSpace); // The Chosen Word

        let TheChosenWord = Array.from(randomValueValue.toLowerCase());

        TheChosenWord.forEach((wordLetter, wordIndex) => {

            // If The Clicked Letter Equal To One Of The Chosen Word Letter
            if (theClickedLetter === wordLetter) {

                // Set Status To Correct
                theStatus = true;

                // console.log(`Found At Index Number ${wordindex}`);

                // Loop On All Guess Spans
                guessSpan.forEach((span, spanIndex) => {

                    if (wordIndex === spanIndex) {

                        span.innerHTML = theClickedLetter;

                    }

                });

            }

        });

        // Outside Loop 
        // console.log(theStatus);

        // If Letter Is Wrong
        if (theStatus !== true) {

            // Increase The Wrong Attempts
            wrongAttempts++;

            // Add Class Wrong On The Draw Element
            theDraw.classList.add(`wrong-${wrongAttempts}`);

            // Play Fail Sound
            document.getElementById("fail").play();

            if (wrongAttempts === 8) {

                endGame();

                lettersContainers.classList.add("finished");

            }

        } else {

            // Play Success Sound
            document.getElementById("success").play();

        }

    }

});

// End Game Function    
function endGame() {

    // Create Popup Div
    let div = document.createElement("div");

    // Create Text 
    let divText = document.createTextNode(`Game Over, The Word Is ${randomValueValue}`);

    // Append Text To Div 
    div.appendChild(divText);

    // Add Class On div 
    div.className = 'popup';

    // Append To The Body 
    document.body.appendChild(div);

}
