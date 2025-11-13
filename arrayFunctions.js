// Select DOM elements
const animationScreen = document.querySelector('#AnimationScreen');
const deletionBtn = document.querySelector('#deleteBtn');
const searchBtn = document.querySelector('#searchBtn');
const createBtn = document.querySelector('#createBtn');
const updateBtn = document.querySelector('#updateBtn');
const insertBtn = document.querySelector('#insertBtn');

import { codeContainer } from "./codeContainer.js";
import { linearSearchCode } from "./codeContainer.js";
import { DeletionCode } from "./codeContainer.js";
import { codeUpdater } from "./codeContainer.js";
import { errorMessageCntn } from "./codeContainer.js";
import { updationInArrayCode } from "./codeContainer.js";
import { insertionInArrayCode } from "./codeContainer.js";

// Array setup
var arrayCapacity = 8;
var arraySize = 0;
var array = [];

var arrayDiv = document.createElement("div");
arrayDiv.id = 'array';

createArray(array, arrayCapacity);
randomNumberPutterInArray(array);

// Fill array with random numbers
function randomNumberPutterInArray(array) {
    for (let i = 0; i < arrayCapacity / 2; i++) {
        array[i].children[1].textContent = Math.floor(Math.random() * 100);
        // array[i].children[1].textContent = i + 1;
        arraySize++;
        // console.log(arraySize)

    }
}


// Utility delay function
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function createArray(array, capacity) {
    // Create array elements
    for (let i = 0; i < capacity; i++) {
        const arrayContainer = document.createElement("div");
        arrayContainer.id = 'arrayContainer';

        const pointerContainer = document.createElement("div");
        pointerContainer.classList.add('pointer');

        const value = document.createElement("div");
        value.classList.add('value');

        const index = document.createElement("div");
        index.classList.add('index');
        index.textContent = i;

        arrayContainer.appendChild(pointerContainer);
        arrayContainer.appendChild(value);
        arrayContainer.appendChild(index);

        array.push(arrayContainer);
        arrayDiv.appendChild(arrayContainer);
    }

    // Highlight the front of the array
    array[0].children[1].classList.add('front');

    // Append array to animation screen
    animationScreen.appendChild(arrayDiv);

}

function clearAnimationScreen() {
    arrayDiv.innerHTML = '';
    array.length = 0;
    arraySize = 0;
}

// Delete value from array with animation
async function deleteValueFromArray(array, index) {
    index = parseInt(index);
    codeContainer.children[2].style.backgroundColor = "blue";
    await delay(1000);
    if (index < 0 || index >= arraySize) {
        codeContainer.children[2].style.backgroundColor = "#171717";
        codeContainer.children[3].style.backgroundColor = "blue";
        errorMessageUpdateAndAnimation("<b>⚠ Error:</b> Invalid index!");
        await delay(1000);


        codeContainer.children[3].style.backgroundColor = "#171717";
        codeContainer.children[4].style.backgroundColor = "blue";
        await delay(1000);
        codeContainer.children[4].style.backgroundColor = "#171717";

        return;
    }
    codeContainer.children[2].style.backgroundColor = "#171717";
    codeContainer.children[8].style.backgroundColor = "blue";
    await delay(1000);
    for (let j = index; j < arraySize - 1; j++) {
        codeContainer.children[8].style.backgroundColor = "#171717";
        codeContainer.children[9].style.backgroundColor = "blue";

        array[j].children[0].textContent = `i`;
        array[j + 1].children[0].textContent = 'i+1';
        array[j + 1].children[1].classList.add('selected2');
        array[j].children[1].classList.add('selected1');

        await delay(1000);
        array[j].children[1].textContent = array[j + 1].children[1].textContent;

        await delay(1000);
        array[j].children[0].textContent = '';
        array[j + 1].children[0].textContent = '';
        array[j + 1].children[1].classList.remove('selected2');
        array[j].children[1].classList.remove('selected1');

        codeContainer.children[9].style.backgroundColor = "#171717";
        codeContainer.children[8].style.backgroundColor = "blue";
        await delay(1000);
    }

    codeContainer.children[8].style.backgroundColor = "#171717";
    codeContainer.children[12].style.backgroundColor = "blue";

    array[arraySize - 1].children[0].textContent = 'S-1';
    array[arraySize - 1].children[1].classList.add('selected1');
    await delay(1000);

    array[arraySize - 1].children[1].textContent = '';
    array[arraySize - 1].children[0].textContent = '';
    array[arraySize - 1].children[1].classList.remove('selected1');
    codeContainer.children[12].style.backgroundColor = "#171717";
    await delay(1000);

    codeContainer.children[14].style.backgroundColor = "blue";
    await delay(1000);
    arraySize--;
    codeContainer.children[14].style.backgroundColor = "#171717";

    errorMessageUpdateAndAnimation("<b>⚠</b> No Error Messages");
}



// linear search on array
async function linearSearchInArray(array, key) {
    key = parseInt(key);

    codeContainer.children[2].style.backgroundColor = "blue";
    await delay(1000);

    if (arraySize <= 0) {
        codeContainer.children[2].style.backgroundColor = "#171717";
        codeContainer.children[3].style.backgroundColor = "blue";
        errorMessageUpdateAndAnimation("<b>⚠ Error:</b> Array is Empty!");
        await delay(1000);

        codeContainer.children[3].style.backgroundColor = "#171717";
        codeContainer.children[4].style.backgroundColor = "blue";
        await delay(1000);
        codeContainer.children[4].style.backgroundColor = "#171717";

        return;
    }

    codeContainer.children[2].style.backgroundColor = "#171717";
    codeContainer.children[7].style.backgroundColor = "blue";
    await delay(1000);

    for (let i = 0; i < arraySize; i++) {

        array[i].children[0].textContent = 'i';
        codeContainer.children[7].style.backgroundColor = "#171717";
        codeContainer.children[8].style.backgroundColor = "blue";

        array[i].children[1].classList.add('selected1');
        await delay(1000);
        array[i].children[1].classList.remove('selected1');
        let temp = array[i].children[1].textContent;
        temp = parseInt(temp);

        if (temp == key) {
            codeContainer.children[8].style.backgroundColor = "#171717";
            codeContainer.children[9].style.backgroundColor = "blue";
            await delay(1000);

            codeContainer.children[9].style.backgroundColor = "#171717";

            array[i].children[1].classList.add('selected2');
            await delay(10000);

            array[i].children[0].textContent = '';
            array[i].children[1].classList.remove('selected2');
            errorMessageUpdateAndAnimation("<b>⚠</b> No Error Messages");

            return i;
        }

        array[i].children[0].textContent = '';
        codeContainer.children[8].style.backgroundColor = "#171717";
        codeContainer.children[7].style.backgroundColor = "blue";
        await delay(1000);
    }

    array[arraySize - 1].children[1].classList.remove('selected2');

    codeContainer.children[7].style.backgroundColor = "#171717";
    codeContainer.children[13].style.backgroundColor = "blue";
    errorMessageUpdateAndAnimation("<b>⚠ Error:</b> Value does not exist!");
    await delay(1000);

    codeContainer.children[13].style.backgroundColor = "#171717";
    codeContainer.children[14].style.backgroundColor = "blue";
    await delay(1000);
    codeContainer.children[14].style.backgroundColor = "#171717";

    return -1;
}

// updation in array
async function updationInArray(array, index, newValue) {
    index = parseInt(index);
    codeContainer.children[3].style.backgroundColor = "blue";
    await delay(1000);
    if (index < 0 || index >= arraySize) {
        codeContainer.children[3].style.backgroundColor = "#171717";
        codeContainer.children[4].style.backgroundColor = "blue";
        errorMessageUpdateAndAnimation("<b>⚠ Error:</b> Invalid index!");
        await delay(1000);

        codeContainer.children[4].style.backgroundColor = "#171717";
    }
    else {
        codeContainer.children[3].style.backgroundColor = "#171717";
        codeContainer.children[5].style.backgroundColor = "blue";
        await delay(500);

        codeContainer.children[5].style.backgroundColor = "#171717";
        codeContainer.children[6].style.backgroundColor = "blue";
        array[index].children[1].classList.add('selected2');
        array[index].children[1].textContent = newValue;
        await delay(1000);

        array[index].children[1].classList.remove('selected2');

        codeContainer.children[6].style.backgroundColor = "#171717";
        errorMessageUpdateAndAnimation("<b>⚠</b> No Error Messages");
    }
}

// insertion in array
async function insertionInArray(array, index, value) {

    codeContainer.children[3].style.backgroundColor = "blue";
    await delay(1000);

    if (arraySize >= arrayCapacity) {
        codeContainer.children[3].style.backgroundColor = "#171717";
        codeContainer.children[4].style.backgroundColor = "blue";
        errorMessageUpdateAndAnimation("<b>⚠ Error:</b> Array is full");
        await delay(1000);

        codeContainer.children[4].style.backgroundColor = "#171717";
        codeContainer.children[5].style.backgroundColor = "blue";
        await delay(1000);
        codeContainer.children[5].style.backgroundColor = "#171717";

        return false;
    }

    codeContainer.children[3].style.backgroundColor = "#171717";
    codeContainer.children[7].style.backgroundColor = "blue";
    await delay(1000);

    if (index < 0 || index > arraySize) {
        codeContainer.children[7].style.backgroundColor = "#171717";
        codeContainer.children[8].style.backgroundColor = "blue";
        errorMessageUpdateAndAnimation("<b>⚠ Error:</b> Invalid index");
        await delay(1000);

        codeContainer.children[8].style.backgroundColor = "#171717";
        codeContainer.children[9].style.backgroundColor = "blue";
        await delay(1000);
        codeContainer.children[9].style.backgroundColor = "#171717";

        return false;
    }

    codeContainer.children[7].style.backgroundColor = "#171717";
    codeContainer.children[12].style.backgroundColor = "blue";
    await delay(1000);

    for (let i = arraySize; i > index; --i) {

        array[i].children[0].textContent = 'i';
        array[i - 1].children[0].textContent = 'i-1';
        codeContainer.children[12].style.backgroundColor = "#171717";
        codeContainer.children[13].style.backgroundColor = "blue";
        array[i].children[1].classList.add('selected2');
        array[i - 1].children[1].classList.add('selected1');
        await delay(1000);

        array[i].children[1].textContent = array[i - 1].children[1].textContent
        await delay(1000);

        array[i].children[0].textContent = '';
        array[i - 1].children[0].textContent = '';
        codeContainer.children[13].style.backgroundColor = "#171717";
        codeContainer.children[12].style.backgroundColor = "blue";
        array[i].children[1].classList.remove('selected2');
        array[i - 1].children[1].classList.remove('selected1');
        await delay(1000);
    }

    array[index].children[0].textContent = 'idx';
    codeContainer.children[12].style.backgroundColor = "#171717";
    codeContainer.children[16].style.backgroundColor = "blue";
    array[index].children[1].classList.add('selected2');
    await delay(1000);

    array[index].children[1].textContent = value;
    await delay(1000);
    array[index].children[0].textContent = '';


    codeContainer.children[16].style.backgroundColor = "#171717";
    codeContainer.children[17].style.backgroundColor = "blue";
    array[index].children[1].classList.remove('selected2');
    arraySize++;
    await delay(1000);

    codeContainer.children[17].style.backgroundColor = "#171717";
    codeContainer.children[18].style.backgroundColor = "blue";
    errorMessageUpdateAndAnimation("<b>⚠</b> No Error Messages");
    await delay(1000);
    codeContainer.children[18].style.backgroundColor = "#171717";

    return true;
}

async function errorMessageUpdateAndAnimation(message) {
    errorMessageCntn.innerHTML = message;
    errorMessageCntn.style.scale = '1.2';
    await delay(1000);
    errorMessageCntn.style.scale = '1';
}

// Event listeners
deletionBtn.addEventListener('click', () => {
    codeUpdater(DeletionCode);
    const input = document.querySelector('#deleteInput').value;
    deleteValueFromArray(array, input);

});

searchBtn.addEventListener('click', () => {
    codeUpdater(linearSearchCode);
    const input = document.querySelector('#searchInput').value;
    linearSearchInArray(array, input);
});

createBtn.addEventListener('click', () => {
    clearAnimationScreen();
    let input = document.querySelector('#createInput').value;
    arrayCapacity = input;
    createArray(array, input);
    randomNumberPutterInArray(array);
});

updateBtn.addEventListener('click', () => {
    codeUpdater(updationInArrayCode);
    let index = document.querySelector('#updateIndexInput').value;
    let newValue = document.querySelector('#updatenewValueInput').value;
    console.log(index, newValue);
    updationInArray(array, index, newValue);
});

insertBtn.addEventListener('click', () => {
    codeUpdater(insertionInArrayCode);
    let index = document.querySelector('#insertIndexInput').value;
    let value = document.querySelector('#insertNewValueInput').value;
    insertionInArray(array, index, value);
});