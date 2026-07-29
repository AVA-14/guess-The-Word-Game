// setting of the game name
let myTitle = document.querySelector("header > h1");
let myGameName = `Guess The Word`;
document.title = `${myGameName}`;
myTitle.textContent = `${myGameName}`;
let myFooter = document.querySelector("footer > p");
myFooter.textContent = `${myGameName} Created By Ava`;


// choose the random word from the array
let words = [
    "school",
    "manage",
    "banana",
    "server",
    "Bright",
    "Circle",
    "Friend",
    "Author",
    "Summer",
    "Animal",
    "Spirit",
    "Forest",
    "Planet",
    "Danger",
    "Castle",
    "Breath",
    "Garden",
    "Winter",
    "Silver",
    "Market",
    "Travel",
    "Answer",
    "Branch",
    "Beauty",
    "Flight",
    "Secret",
    "Laughs",
    "Shadow",
    "Weapon",
    "Design",
    "Thrown",
    "Bottle",
    "Simple"
];
let myWord = words[Math.floor(Math.random() * words.length)].toLowerCase();

// general Information
let myTries = 6;
let myLetters = 6;

// hints setting
let numberOfHints = 2;
let hintButton = document.querySelector(".hint");
hintButton.querySelector('span').innerHTML = numberOfHints;

// generate game tries
function generateInputs(){
    let guesses = document.querySelector(".guesses");
    for(let i = 1; i <= myTries ; i++){
        let myInputs = document.createElement("div");
        myInputs.classList.add(`input-${i}`);
        myInputs.innerHTML = `<span>try ${i}</span>`;
        if(i !== 1){
            myInputs.classList.add(`disable-input`);
        }
        // generate inputs
        for(let j = 1 ; j <= myLetters ; j++){
            let myInput = document.createElement("input");
            myInput.type = 'text';
            myInput.id = `input-${i}-letter-${j}`;
            myInput.setAttribute("maxLength",1);
            myInputs.appendChild(myInput);
        }
        guesses.appendChild(myInputs);
    }
    // focus on first input field
    guesses.children[0].children[1].focus();

    // disable all inputs except first one
    const disableInput = document.querySelectorAll(".disable-input input");
    disableInput.forEach(e => e.disabled = true);

    // focus on the next input
    const allInputs = document.querySelectorAll("input");
    allInputs.forEach((e,index) => {
        e.addEventListener('input',function(){
            e.value = e.value.toUpperCase();
            let nextInput = allInputs[index + 1];
            if(nextInput) nextInput.focus();
        })

        // ArrowRight & ArrowLeft
        e.addEventListener("keydown",function(event){
            if(event.key === "ArrowRight" && index < allInputs.length - 1){
                allInputs[index + 1].focus();
            }else if(event.key === "ArrowLeft" && index > 0){
                allInputs[index - 1].focus();
            }else if(event.key === "Backspace" && index > 0){
                if(allInputs[index].disabled === false){
                    allInputs[index].value = "";
                    if(allInputs[index - 1].disabled === false){
                        allInputs[index - 1].value = "";
                        allInputs[index - 1].focus();
                    }
                }
            }
        })
    })
}

let checkButton = document.querySelector(".check"); 
checkButton.addEventListener('click',handleTheTries);
let currentTry = 1;
let finalResult = document.querySelector(".result");


// check if the word is correct or not in place or wrong
function handleTheTries(){
    let tryAgain = true;
    for(let i = 0; i < myLetters ; i++){
        let tryLetter = document.querySelector(`#input-${currentTry}-letter-${i+1}`);
        let realLetter = myWord[i];
        // check the try word with real one
        if(realLetter === tryLetter.value.toLowerCase()){
            tryLetter.classList.add("in-place");
        }else if(myWord.includes(tryLetter.value.toLowerCase()) && tryLetter.value.toLowerCase() !== ""){
            tryLetter.classList.add("right-not-in-place");
            tryAgain = false;
        }else {
            tryLetter.classList.add("no");
            tryAgain = false;
        }
    }
    // check if the answer is right or not
    if(tryAgain){
        checkButton.classList.add('disable');
        hintButton.classList.add('disable');
        if(currentTry === 1)finalResult.innerHTML = `you win after <span>${currentTry}</span> try`;
        else finalResult.innerHTML = `you win after <span>${currentTry}</span> tries`;

    }else{
        // go to the next try if it possible
        document.querySelector(`.input-${currentTry}`).classList.add("disable-input");
        document.querySelectorAll(`.input-${currentTry} > input`).forEach(e =>{
            e.disabled = true;
        })

        currentTry++;

        let element = document.querySelector(`.input-${currentTry}`);
        if(element){
            document.querySelector(`.input-${currentTry}`).classList.remove("disable-input");
            document.querySelectorAll(`.input-${currentTry} > input`).forEach(e =>{
                e.disabled = false;
            })
            element.children[1].focus();
        }else{
            checkButton.classList.add('disable');
            hintButton.classList.add('disable');
            finalResult.innerHTML = `you lost the word is <span>${myWord}</span>`;
        }
    }
}

hintButton.addEventListener('click', getTheHint);
// hint function
function getTheHint(){
    if(numberOfHints !== 0){
        let enabledInputs = document.querySelectorAll('div:not(.disable-input) > input');
        let availableIndex = Array.from(enabledInputs).filter(el => el.value === "");
        let arrayEnableInputs = Array.from(enabledInputs);
        if(availableIndex.length > 0){
            numberOfHints--;
            hintButton.querySelector('span').innerHTML = numberOfHints;
            let randomIndex = Math.floor(Math.random() * availableIndex.length)
            availableIndex[randomIndex].value = myWord[arrayEnableInputs.indexOf(availableIndex[randomIndex])].toUpperCase();
        }
    }
    if(numberOfHints === 0){
        hintButton.classList.add("disable");
    }
}


// function on
window.onload = function(){
    generateInputs();
}