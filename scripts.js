// Array with all the dice
let dice = new Array();
// Amount of dice currently on the webpage
let count;
// div on the html that contains all the dice
let $diceDiv = $('#diceDiv');

// Functionality on page loaded
$(function () {
    // sets the amount of dice on to 0
    count = 0;

    let $generateDie = $('#generateDie');
    let $rollDice = $('#rollDice');
    let $sumDice = $('#sumDice');

    $($generateDie).on('click', () => dice.push(new Die()))
    $($rollDice).on('click', function () {
        dice.forEach((die) => die.roll());
    });
    $($sumDice).on('click', () => sumDice());

})

// Object to create a die and show it on the page
class Die {

    constructor() {
        this.divDie = $('<div class="die col-12 col-md-6 col-lg-4 rounded border border-1 border-black shadow mb-3" id="0">0</div>');
        count++;
        this.id = count;
        this.roll();
        this.divDie.appendTo($diceDiv);
        this.eventListenners();
    }

    // Roll this dice, changing it's value
    roll() {
        this.value = randVal(1, 7);
        $(this.divDie).html(this.value);
        $(this.divDie).attr('id', count);
    }

    // Removes this dice
    remove() {
        dice = dice.filter((die) => die.id != this.id);
        this.divDie.remove();
    }

    eventListenners() {
        this.divDie.on('click', () => this.roll());
        this.divDie.on('dblclick', () => this.remove());
    }
}

// Function to create a random value
function randVal(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}

// Add the values of all current dice and shows it in an alert
function sumDice() {
    let total = 0;
    dice.forEach((die) => total += die.value);
    $('.modal-body').html(`The total value of the dice currently is ${total}`);
    // alert(`The total value of the dice currently is ${total}`);
}

