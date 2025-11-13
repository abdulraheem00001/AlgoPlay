const animationScreen = document.querySelector('#AnimationScreen');
const createBtn = document.querySelector('#createBtn');
const insertAtTailBtn = document.querySelector('#insertAtTailBtn');
const insertAtHeadBtn = document.querySelector('#insertAtHeadBtn');
const deleteFromHeadBtn = document.querySelector('#deleteFromHeadBtn');
const deleteFromTailBtn = document.querySelector('#deleteFromTailBtn');
const searchBtn = document.querySelector('#searchBtn');
const updateBtn = document.querySelector('#updateBtn');

var linkListDiv = document.createElement("div");
linkListDiv.id = 'LinkList';

var linkList = [];
var linkListArrows = [];
var linklistSize = 3;
var addresslist = [];

import { codeUpdater, searchInSingleLinkList } from "./codeContainer.js";
import { codeContainer } from "./codeContainer.js";
import { insertAtTailInSingleLinkListCode } from "./codeContainer.js";
import { insertAtHeadInSingleLinkListCode } from "./codeContainer.js";
import { deleteFromHeadSingleLinkListCode } from "./codeContainer.js";
import { deleteFromTailSingleLinkListCode } from "./codeContainer.js";
import { updationInSingleLinkListCode } from "./codeContainer.js";

// console.log(linkList[0].children[1].children[0])
// console.log(linkList[0].children[2].children[0])
// console.log(linkList[0].children[2].children[1])

createLinkList(linklistSize);

// Create LinkList
function createLinkList(Size) {
    linkListDiv.innerHTML = '';
    linkList.length = 0;
    linkListArrows.length = 0;
    addresslist.length = 0;

    for (let i = 0; i < Size; i++) {
        // Create main container
        const nodeCntn = document.createElement("div");
        nodeCntn.className = "nodeCntn";

        // Create Head pointer
        const pointer = document.createElement("div");
        pointer.className = "pointer";
        nodeCntn.appendChild(pointer);

        // Create address container
        const addressCntn = document.createElement("div");
        addressCntn.className = "addressCntn";

        const nodeAddress = document.createElement("div");
        nodeAddress.className = "nodeAddress";

        addressCntn.appendChild(nodeAddress);
        nodeCntn.appendChild(addressCntn);

        // Create node
        const node = document.createElement("div");
        node.className = "node";

        const data = document.createElement("div");
        data.className = "data";

        const next = document.createElement("div");
        next.className = "next";

        node.appendChild(data);
        node.appendChild(next);
        nodeCntn.appendChild(node);

        // Create variable container
        const variableCntn = document.createElement("div");
        variableCntn.className = "variableCntn";

        const dataLabel = document.createElement("div");
        dataLabel.className = "data";
        dataLabel.textContent = "data";

        const nextLabel = document.createElement("div");
        nextLabel.className = "next";
        nextLabel.textContent = "next";

        variableCntn.appendChild(dataLabel);
        variableCntn.appendChild(nextLabel);
        nodeCntn.appendChild(variableCntn);
        linkListDiv.appendChild(nodeCntn);

        linkList.push(nodeCntn);

        // Create the main div with id "arrow"
        const arrowDiv = document.createElement("div");
        arrowDiv.classList.add("arrow");

        // Create the SVG element
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        svg.setAttribute("viewBox", "0 0 25 25");

        // Create the path inside the SVG
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("style", "fill:#ffffff");
        path.setAttribute("d", "m17.5 5.999-.707.707 5.293 5.293H1v1h21.086l-5.294 5.295.707.707L24 12.499l-6.5-6.5z");
        path.setAttribute("data-name", "Right");

        // Append path to SVG, and SVG to the div
        svg.appendChild(path);
        arrowDiv.appendChild(svg);
        linkListDiv.appendChild(arrowDiv);

        linkListArrows.push(arrowDiv);

    }

    if (Size >= 1) {
        // Finally, append to animationScreen
        animationScreen.appendChild(linkListDiv);
        linkList[0].children[0].textContent = 'Head';
        linkList[linkList.length - 1].children[0].textContent = 'Tail';
        linkListArrows[linkListArrows.length - 1].style.visibility = 'hidden';
        randomNumberPutterInLinkList();
        generateRandomAddressAndPutInLinkList();
        linkNodes();
    }

    if (Size == 1) {
        linkList[0].children[0].textContent = 'Head & Tail';
    }

}

async function insertAtEnd(value) {
    clearPreviousAnimation();

    // Create main container
    const nodeCntn = document.createElement("div");
    nodeCntn.className = "nodeCntn";

    // Create Head pointer
    const pointer = document.createElement("div");
    pointer.className = "pointer";
    nodeCntn.appendChild(pointer);

    // Create address container
    const addressCntn = document.createElement("div");
    addressCntn.className = "addressCntn";

    const nodeAddress = document.createElement("div");
    nodeAddress.className = "nodeAddress";

    addressCntn.appendChild(nodeAddress);
    nodeCntn.appendChild(addressCntn);

    // Create node
    const node = document.createElement("div");
    node.className = "node";

    const data = document.createElement("div");
    data.className = "data";
    data.textContent = "";

    const next = document.createElement("div");
    next.className = "next";
    next.textContent = "Null";

    node.appendChild(data);
    node.appendChild(next);
    nodeCntn.appendChild(node);

    // Create variable container
    const variableCntn = document.createElement("div");
    variableCntn.className = "variableCntn";

    const dataLabel = document.createElement("div");
    dataLabel.className = "data";
    dataLabel.textContent = "data";

    const nextLabel = document.createElement("div");
    nextLabel.className = "next";
    nextLabel.textContent = "next";

    variableCntn.appendChild(dataLabel);
    variableCntn.appendChild(nextLabel);
    nodeCntn.appendChild(variableCntn);
    ;

    linkList.push(nodeCntn);

    // Create the main div with id "arrow"
    const arrowDiv = document.createElement("div");
    arrowDiv.classList.add("arrow");

    // Create the SVG element
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svg.setAttribute("viewBox", "0 0 25 25");

    // Create the path inside the SVG
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("style", "fill:#ffffff");
    path.setAttribute("d", "m17.5 5.999-.707.707 5.293 5.293H1v1h21.086l-5.294 5.295.707.707L24 12.499l-6.5-6.5z");
    path.setAttribute("data-name", "Right");

    // Append path to SVG, and SVG to the div
    svg.appendChild(path);
    arrowDiv.appendChild(svg);

    linkListArrows.push(arrowDiv);


    if (linkList.length == 1) {
        linkList[0].children[0].textContent = '';
        linkList[linkList.length - 1].children[1].children[0].textContent = `0x${Math.floor(Math.random() * 9999)}`;
        addresslist.push(linkList[linkList.length - 1].children[1].children[0].textContent);
        data.textContent = value;
        linkListDiv.appendChild(nodeCntn);
        linkListDiv.appendChild(arrowDiv);
        linkListArrows[linkListArrows.length - 1].style.visibility = 'hidden';
        codeContainer.children[1].style.backgroundColor = "blue";
        await delay(2000);

        codeContainer.children[1].style.backgroundColor = "#171717";
        codeContainer.children[3].style.backgroundColor = "blue";
        await delay(2000);

        codeContainer.children[3].style.backgroundColor = "#171717";
        codeContainer.children[5].style.backgroundColor = "blue";
        linkList[0].children[0].textContent = 'Head & Tail'
        await delay(2000);
        codeContainer.children[5].style.backgroundColor = "#171717";
        return;
    }
    else {
        linkListDiv.appendChild(nodeCntn);
        linkListDiv.appendChild(arrowDiv);
    }

    linkList[linkList.length - 2].children[0].classList.add('pointerSelected');
    linkList[linkList.length - 2].children[1].classList.add('addressCntnSelected');
    linkList[linkList.length - 2].children[2].children[0].classList.add('nodeCntnDataSelected');
    linkList[linkList.length - 2].children[2].children[1].classList.add('nodeCntnNextSelected');
    await delay(1000);

    linkList[linkList.length - 2].children[0].classList.remove('pointerSelected');
    linkList[linkList.length - 2].children[1].classList.remove('addressCntnSelected');
    linkList[linkList.length - 2].children[2].children[0].classList.remove('nodeCntnDataSelected');
    linkList[linkList.length - 2].children[2].children[1].classList.remove('nodeCntnNextSelected');

    linkListArrows[linkListArrows.length - 1].style.visibility = 'hidden';

    linkList[linkList.length - 1].children[1].children[0].textContent = `0x${Math.floor(Math.random() * 9999)}`;
    addresslist.push(linkList[linkList.length - 1].children[1].children[0].textContent);

    linkList[linkList.length - 1].children[0].classList.add('pointerSelected');
    linkList[linkList.length - 1].children[1].classList.add('addressCntnSelected');
    linkList[linkList.length - 1].children[2].children[0].classList.add('nodeCntnDataSelected');
    linkList[linkList.length - 1].children[2].children[1].classList.add('nodeCntnNextSelected');
    codeContainer.children[1].style.backgroundColor = "blue";
    await delay(2000);
    linkList[linkList.length - 1].children[0].classList.remove('pointerSelected');
    linkList[linkList.length - 1].children[1].classList.remove('addressCntnSelected');
    linkList[linkList.length - 1].children[2].children[0].classList.remove('nodeCntnDataSelected');
    linkList[linkList.length - 1].children[2].children[1].classList.remove('nodeCntnNextSelected');

    linkList[linkList.length - 1].children[2].children[0].classList.add('nodeCntnDataSelected');
    await delay(1000);
    data.textContent = value;
    await delay(1000);
    codeContainer.children[1].style.backgroundColor = "#171717";
    codeContainer.children[3].style.backgroundColor = "blue";
    await delay(2000);
    codeContainer.children[3].style.backgroundColor = "#171717";
    linkList[linkList.length - 1].children[2].children[0].classList.remove('nodeCntnDataSelected');

    codeContainer.children[7].style.backgroundColor = "blue";
    nodeCntn.children[1].classList.add('addressCntnClick');
    linkList[linkList.length - 2].children[0].classList.add('pointerSelected');
    linkList[linkList.length - 2].children[2].children[1].classList.add('addressCntnSelected');
    await delay(2000);

    linkList[linkList.length - 2].children[2].children[1].textContent = addresslist[addresslist.length - 1];
    linkListArrows[linkListArrows.length - 2].style.visibility = 'visible';
    await delay(2000);

    nodeCntn.children[1].classList.remove('addressCntnClick');
    linkList[linkList.length - 2].children[2].children[1].classList.remove('addressCntnSelected');

    codeContainer.children[7].style.backgroundColor = "#171717";
    codeContainer.children[8].style.backgroundColor = "blue";
    linkList[linkList.length - 2].children[0].textContent = "";
    linkList[0].children[0].textContent = "Head";
    await delay(2000);
    linkList[linkList.length - 2].children[0].classList.remove('pointerSelected');

    linkList[linkList.length - 1].children[0].classList.add('pointerSelected');
    linkList[linkList.length - 1].children[0].textContent = "Tail";
    await delay(2000);
    linkList[linkList.length - 1].children[0].classList.remove('pointerSelected');

    codeContainer.children[8].style.backgroundColor = "#171717";
    errorMessageUpdateAndAnimation('Sucessfully inserted!');
}

async function insertAtHead(value) {
    clearPreviousAnimation();

    runningCurrentCodeLine(1);
    createNode(0);
    linkListArrows[0].style.visibility = 'hidden';


    if (linkList.length == 1) {
        runningCurrentCodeLine(1);
        linkList[0].children[2].children[0].textContent = value;
        await delay(1000);
        unRunCurrentCodeLine(1);

        runningCurrentCodeLine(2);
        linkList[0].children[2].children[1].textContent = 'Null';
        await delay(1000);
        unRunCurrentCodeLine(2);

        runningCurrentCodeLine(3);
        linkList[0].children[0].textContent = 'Head';
        await delay(1000);
        unRunCurrentCodeLine(3);

        runningCurrentCodeLine(5);
        await delay(1000);
        unRunCurrentCodeLine(5);

        runningCurrentCodeLine(6);
        linkList[0].children[0].textContent = 'Head & Tail';
        await delay(1000);
        unRunCurrentCodeLine(6);
        errorMessageUpdateAndAnimation('Sucessfully inserted!');
        return;
    }

    clickNodeAnimation(1);
    selectedNodeAnimation(0);
    await delay(2000);
    unClickNodeAnimation(1);

    linkList[0].children[2].children[0].classList.add('nodeCntnDataSelected');
    await delay(1000);
    linkList[0].children[2].children[0].textContent = value;
    await delay(2000);
    linkList[0].children[2].children[0].classList.remove('nodeCntnNextSelected');
    unRunCurrentCodeLine(1);

    linkList[0].children[2].children[1].classList.add('nodeCntnDataSelected');
    linkList[1].children[1].classList.add('addressCntnClick');
    linkList[1].children[0].classList.add('pointerClick');
    runningCurrentCodeLine(2);
    await delay(2000);
    linkList[0].children[2].children[1].textContent = linkList[1].children[1].children[0].textContent;
    linkListArrows[0].style.visibility = 'visible';
    await delay(2000);
    linkList[0].children[2].children[1].classList.remove('nodeCntnDataSelected');
    linkList[1].children[1].classList.remove('addressCntnClick');
    unRunCurrentCodeLine(2);

    runningCurrentCodeLine(3);
    linkList[0].children[0].classList.add('pointerSelected');
    linkList[0].children[0].textContent = 'Head';
    linkList[1].children[0].textContent = '';
    if (linkList.length == 2) {
        linkList[1].children[0].textContent = 'Tail';
    }
    await delay(2000);
    unSelectedNodeAnimation(0);

    linkList[1].children[0].classList.remove('pointerClick');
    linkList[0].children[0].classList.remove('pointerSelected');
    unRunCurrentCodeLine(3);
    runningCurrentCodeLine(5);
    await delay(1000);
    unRunCurrentCodeLine(5);
    errorMessageUpdateAndAnimation('Sucessfully inserted!');
}

async function deleteFromHead() {
    clearPreviousAnimation();

    runningCurrentCodeLine(1);
    await delay(1000);
    if (linkList.length == 0) {
        unRunCurrentCodeLine(1);
        runningCurrentCodeLine(2);
        errorMessageUpdateAndAnimation("<b>⚠ Error:</b> List is already empty!");
        await delay(1000);
        unRunCurrentCodeLine(2);
        runningCurrentCodeLine(3);
        await delay(1000);
        unRunCurrentCodeLine(3);
        return;
    }

    unRunCurrentCodeLine(1);
    runningCurrentCodeLine(5);
    linkList[0].children[0].classList.add('pointerSelected');
    selectedNodeAnimation(0);
    await delay(2000);
    linkList[0].children[0].textContent = 'Head & Temp';

    if (linkList.length == 1) {

        selectedNodeAnimation(0);
        linkList[0].children[0].textContent = 'Head & Tail & Temp';
        await delay(2000);
        unRunCurrentCodeLine(5);

        runningCurrentCodeLine(6);
        linkList[0].children[0].textContent = 'Tail & Temp';
        await delay(2000);
        unRunCurrentCodeLine(6);

        runningCurrentCodeLine(7);
        await delay(2000);
        unRunCurrentCodeLine(7);

        runningCurrentCodeLine(8);
        linkList[0].children[0].textContent = 'Temp';
        await delay(2000);
        unRunCurrentCodeLine(8);

        runningCurrentCodeLine(10);
        await delay(2000);
        unRunCurrentCodeLine(10);

        linkList[0].remove();
        linkListArrows[0].remove();
        linkList.splice(0, 1);
        linkListArrows.splice(0, 1);
        addresslist.splice(0, 1);
        errorMessageUpdateAndAnimation('Sucessfully Deleted!');
        return;
    }
    await delay(1000);
    unRunCurrentCodeLine(5);
    runningCurrentCodeLine(6)
    selectedNodeAnimation(1);
    await delay(2000);
    if (linkList.length == 2) {
        linkList[0].children[0].textContent = 'Temp';
        linkList[1].children[0].textContent = 'Head & Tail';
    }
    else {
        linkList[0].children[0].textContent = 'Temp';
        linkList[1].children[0].textContent = 'Head';
    }
    await delay(2000);
    unRunCurrentCodeLine(6);

    runningCurrentCodeLine(7);
    await delay(1000);
    unRunCurrentCodeLine(7)

    runningCurrentCodeLine(10);
    await delay(1000);
    unRunCurrentCodeLine(10);

    linkList[0].remove();
    linkListArrows[0].remove();
    linkList.splice(0, 1);
    linkListArrows.splice(0, 1);
    addresslist.splice(0, 1);
    console.log(addresslist)
    unSelectedNodeAnimation(0);
    errorMessageUpdateAndAnimation('Sucessfully Deleted!');
}

async function deleteFromTail() {
    clearPreviousAnimation();

    runningCurrentCodeLine(2);
    await delay(1000);
    if (linkList.length == 0) {
        unRunCurrentCodeLine(2);

        runningCurrentCodeLine(3);
        errorMessageUpdateAndAnimation('<b>⚠ Error:</b> List is empty!');
        await delay(1000);
        unRunCurrentCodeLine(3);

        runningCurrentCodeLine(4);
        await delay(1000);
        unRunCurrentCodeLine(4);

        return;
    }
    unRunCurrentCodeLine(2);

    let tail = linkList.length - 1;

    runningCurrentCodeLine(7);
    await delay(1000);
    if (linkList.length == 1) {
        unRunCurrentCodeLine(7);

        runningCurrentCodeLine(8);
        selectedNodeAnimation(tail);
        await delay(2000);

        linkList[tail].remove();
        linkListArrows[tail].remove();
        linkList.splice(tail, 1);
        linkListArrows.splice(tail, 1);
        addresslist.splice(tail, 1);

        await delay(1000);
        unRunCurrentCodeLine(8);

        runningCurrentCodeLine(9);
        await delay(1000);
        unRunCurrentCodeLine(9);

        runningCurrentCodeLine(10);
        await delay(1000);
        unRunCurrentCodeLine(10);

        return;
    }
    unRunCurrentCodeLine(7);

    runningCurrentCodeLine(13);
    selectedNodeAnimation(0);
    await delay(1000);
    linkList[0].children[0].textContent = 'Head & Temp';
    await delay(1000);
    unRunCurrentCodeLine(13);

    runningCurrentCodeLine(15);
    await delay(1000);

    for (let i = 1; i < linkList.length - 1; i++) {
        unRunCurrentCodeLine(15);
        linkList[i - 1].children[0].textContent = '';
        linkList[0].children[0].textContent = 'Head';

        runningCurrentCodeLine(16);

        clickNodeAnimation(i);
        linkList[i].children[0].textContent = 'Temp';
        await delay(1000);

        unRunCurrentCodeLine(16);

        runningCurrentCodeLine(15);
        await delay(1000);
    }
    unRunCurrentCodeLine(15);
    await delay(1000);

    runningCurrentCodeLine(18);

    selectedNodeAnimation(tail);
    await delay(2000);
    linkList[tail].remove();
    linkListArrows[tail].remove();
    linkList.splice(tail, 1);
    linkListArrows.splice(tail, 1);
    addresslist.splice(tail, 1);
    tail = linkList.length - 1;
    linkListArrows[tail].style.visibility = 'hidden';

    unRunCurrentCodeLine(18);

    runningCurrentCodeLine(19);

    if (linkList.length >= 2) {
        unClickNodeAnimation(tail);
        selectedNodeAnimation(tail);
        await delay(1000);
        linkList[tail].children[0].textContent = 'Temp & Tail';
        await delay(1000);
    }
    else {
        unClickNodeAnimation(tail);
        selectedNodeAnimation(tail);
        await delay(1000);
        linkList[tail].children[0].textContent = 'Head & Temp & Tail';
        await delay(1000);
    }


    unRunCurrentCodeLine(19);

    runningCurrentCodeLine(20);

    selectedNodeAnimation(tail);
    linkList[tail].children[2].children[1].classList.add('addressCntnClick');
    await delay(1000);
    linkList[tail].children[2].children[1].textContent = 'Null';
    await delay(1000);

    linkList[tail].children[2].children[1].classList.remove('addressCntnClick');
    unRunCurrentCodeLine(20);

    if (linkList.length >= 2) {

        linkList[tail].children[0].textContent = 'Tail';
        await delay(1000);
    }
    else {

        linkList[tail].children[0].textContent = 'Head & Tail';
        await delay(1000);
    }

    errorMessageUpdateAndAnimation('Sucessfully Deleted!');
}

async function search(value) {
    clearPreviousAnimation();

    runningCurrentCodeLine(1);

    clickNodeAnimation(0);
    await delay(1000);
    linkList[0].children[0].textContent = 'Head & Temp';
    if (linkList.length == 1) {
        linkList[0].children[0].textContent = 'Head & Tail & Temp';
    }
    await delay(1000);

    unRunCurrentCodeLine(1);

    runningCurrentCodeLine(3);
    await delay(1000);

    for (let i = 0; i < linkList.length; i++) {
        unRunCurrentCodeLine(3);

        runningCurrentCodeLine(4);
        unClickNodeAnimation(i);
        selectedNodeAnimation(i);
        await delay(1000);

        if (linkList[i].children[2].children[0].textContent == value) {
            unRunCurrentCodeLine(4);

            unClickNodeAnimation(i);
            selectedNodeAnimation(i);
            linkList[i].children[2].children[0].classList.add('nodeCntnDataClick');

            runningCurrentCodeLine(5);
            await delay(1000);
            unRunCurrentCodeLine(5);

            if (linkList.length == 1) {
                linkList[i].children[0].textContent = 'Head & Tail';
                errorMessageUpdateAndAnimation('Value Sucessfully find at index ' + i);
                return;
            }

            if (i == linkList.length - 1) {
                linkList[i].children[0].textContent = 'Tail';
            }

            if (i == 0) {
                linkList[i].children[0].textContent = 'Head';
            }

            errorMessageUpdateAndAnimation('Value Sucessfully find at index ' + i);

            return;
        }

        unSelectedNodeAnimation(i);
        clickNodeAnimation(i);
        unRunCurrentCodeLine(4);

        runningCurrentCodeLine(6);
        await delay(1000);

        if (i < linkList.length - 1) {
            clickNodeAnimation(i + 1);
            await delay(1000);
            linkList[i].children[0].textContent = '';
            linkList[i + 1].children[0].textContent = 'Temp';
            linkList[0].children[0].textContent = 'Head';
        }
        if (i == linkList.length - 2) {
            linkList[i + 1].children[0].textContent = 'Tail & Temp';
        }
        if (i == linkList.length - 1) {
            linkList[linkList.length - 1].children[0].textContent = 'Tail';
        }
        if (linkList.length == 1) {
            linkList[0].children[0].textContent = 'Head & Tail';
        }
        await delay(2000);

        unRunCurrentCodeLine(6);

        runningCurrentCodeLine(3);
        await delay(1000);
    }

    unRunCurrentCodeLine(3);

    runningCurrentCodeLine(8);
    await delay(1000);
    unRunCurrentCodeLine(8);


    errorMessageUpdateAndAnimation('<b>⚠ Error:</b> Value not exist!');
}

async function updationInLinkList(key, newValue) {
    clearPreviousAnimation();

    runningCurrentCodeLine(1);

    clickNodeAnimation(0);
    await delay(1000);
    linkList[0].children[0].textContent = 'Head & Temp';
    if (linkList.length == 1) {
        linkList[0].children[0].textContent = 'Head & Tail & Temp';
    }
    await delay(1000);

    unRunCurrentCodeLine(1);

    runningCurrentCodeLine(3);
    await delay(1000);

    for (let i = 0; i < linkList.length; i++) {
        unRunCurrentCodeLine(3);

        runningCurrentCodeLine(4);
        unClickNodeAnimation(i);
        selectedNodeAnimation(i);
        await delay(1000);

        if (linkList[i].children[2].children[0].textContent == key) {
            unRunCurrentCodeLine(4);

            unClickNodeAnimation(i);
            selectedNodeAnimation(i);
            linkList[i].children[2].children[0].classList.add('nodeCntnDataClick');
            linkList[i].children[2].children[0].textContent = newValue;

            runningCurrentCodeLine(5);
            await delay(1000);
            unRunCurrentCodeLine(5);

            if (linkList.length == 1) {
                linkList[i].children[0].textContent = 'Head & Tail';
                errorMessageUpdateAndAnimation('Value Sucessfully updated!');
                return;
            }

            if (i == linkList.length - 1) {
                linkList[i].children[0].textContent = 'Tail';
            }

            if (i == 0) {
                linkList[i].children[0].textContent = 'Head';
            }

            runningCurrentCodeLine(6);
            await delay(1000);
            unRunCurrentCodeLine(6);

            errorMessageUpdateAndAnimation('Value Sucessfully updated!');

            return;
        }

        unSelectedNodeAnimation(i);
        clickNodeAnimation(i);
        unRunCurrentCodeLine(4);

        runningCurrentCodeLine(8);
        await delay(1000);

        if (i < linkList.length - 1) {
            clickNodeAnimation(i + 1);
            await delay(1000);
            linkList[i].children[0].textContent = '';
            linkList[i + 1].children[0].textContent = 'Temp';
            linkList[0].children[0].textContent = 'Head';
        }
        if (i == linkList.length - 2) {
            linkList[i + 1].children[0].textContent = 'Tail & Temp';
        }
        if (i == linkList.length - 1) {
            linkList[linkList.length - 1].children[0].textContent = 'Tail';
        }
        if (linkList.length == 1) {
            linkList[0].children[0].textContent = 'Head & Tail';
        }
        await delay(2000);

        unRunCurrentCodeLine(8);

        runningCurrentCodeLine(3);
        await delay(1000);
    }

    unRunCurrentCodeLine(3);

    runningCurrentCodeLine(10);
    await delay(1000);
    unRunCurrentCodeLine(10);


    errorMessageUpdateAndAnimation('<b>⚠ Error:</b> Value not exist!');
}

async function insertAfterInLinkList(key, newValue) {
    clearPreviousAnimation();

    runningCurrentCodeLine(1);

    clickNodeAnimation(0);
    await delay(1000);
    linkList[0].children[0].textContent = 'Head & Temp';
    if (linkList.length == 1) {
        linkList[0].children[0].textContent = 'Head & Tail & Temp';
    }
    await delay(1000);

    unRunCurrentCodeLine(1);

    runningCurrentCodeLine(3);
    await delay(1000);

    for (let i = 0; i < linkList.length; i++) {
        unRunCurrentCodeLine(3);

        runningCurrentCodeLine(4);
        unClickNodeAnimation(i);
        selectedNodeAnimation(i);
        await delay(1000);

        if (linkList[i].children[2].children[0].textContent == key) {
            unRunCurrentCodeLine(4);

            unClickNodeAnimation(i);
            selectedNodeAnimation(i);
            linkList[i].children[2].children[0].classList.add('nodeCntnDataClick');

            createNode(i + 3);
            linkList[i + 3].children[2].children[0].textContent = newValue;

            runningCurrentCodeLine(5);
            await delay(1000);
            unRunCurrentCodeLine(5);

            if (linkList.length == 1) {
                linkList[i].children[0].textContent = 'Head & Tail';
                errorMessageUpdateAndAnimation('Value Sucessfully updated!');
                return;
            }

            if (i == linkList.length - 1) {
                linkList[i].children[0].textContent = 'Tail';
            }

            if (i == 0) {
                linkList[i].children[0].textContent = 'Head';
            }

            runningCurrentCodeLine(6);
            await delay(1000);
            unRunCurrentCodeLine(6);

            errorMessageUpdateAndAnimation('Value Sucessfully updated!');

            return;
        }

        unSelectedNodeAnimation(i);
        clickNodeAnimation(i);
        unRunCurrentCodeLine(4);

        runningCurrentCodeLine(8);
        await delay(1000);

        if (i < linkList.length - 1) {
            clickNodeAnimation(i + 1);
            await delay(1000);
            linkList[i].children[0].textContent = '';
            linkList[i + 1].children[0].textContent = 'Temp';
            linkList[0].children[0].textContent = 'Head';
        }
        if (i == linkList.length - 2) {
            linkList[i + 1].children[0].textContent = 'Tail & Temp';
        }
        if (i == linkList.length - 1) {
            linkList[linkList.length - 1].children[0].textContent = 'Tail';
        }
        if (linkList.length == 1) {
            linkList[0].children[0].textContent = 'Head & Tail';
        }
        await delay(2000);

        unRunCurrentCodeLine(8);

        runningCurrentCodeLine(3);
        await delay(1000);
    }

    unRunCurrentCodeLine(3);

    runningCurrentCodeLine(10);
    await delay(1000);
    unRunCurrentCodeLine(10);


    errorMessageUpdateAndAnimation('<b>⚠ Error:</b> Value not exist!');
}

// Utility functions

// Fill linklist with random numbers
function randomNumberPutterInLinkList() {
    for (let i = 0; i < linkList.length; i++) {
        linkList[i].children[2].children[0].textContent = Math.floor(Math.random() * 100);
        // linkList[i].children[2].children[0].textContent = i + 1;
    }
}

function generateRandomAddressAndPutInLinkList() {
    for (let i = 0; i < linkList.length; i++) {
        linkList[i].children[1].children[0].textContent = `0x${Math.floor(Math.random() * 9999)}`;
        addresslist[i] = linkList[i].children[1].children[0].textContent;
    }
}

function linkNodes() {
    for (let i = 0; i < addresslist.length; i++) {
        linkList[i].children[2].children[1].textContent = addresslist[i + 1];
    }
    linkList[linkList.length - 1].children[2].children[1].textContent = 'Null';
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function errorMessageUpdateAndAnimation(message) {
    errorMessageCntn.innerHTML = message;
    errorMessageCntn.style.scale = '1.2';
    await delay(1000);
    errorMessageCntn.style.scale = '1';
}

function createNode(index) {
    // Create main container
    const nodeCntn = document.createElement("div");
    nodeCntn.className = "nodeCntn";

    // Create Head pointer
    const pointer = document.createElement("div");
    pointer.className = "pointer";
    nodeCntn.appendChild(pointer);

    // Create address container
    const addressCntn = document.createElement("div");
    addressCntn.className = "addressCntn";

    const nodeAddress = document.createElement("div");
    nodeAddress.className = "nodeAddress";
    nodeAddress.textContent = `0x${Math.floor(Math.random() * 9999)}`;

    addressCntn.appendChild(nodeAddress);
    nodeCntn.appendChild(addressCntn);

    // Create node
    const node = document.createElement("div");
    node.className = "node";

    const data = document.createElement("div");
    data.className = "data";

    const next = document.createElement("div");
    next.className = "next";

    node.appendChild(data);
    node.appendChild(next);
    nodeCntn.appendChild(node);

    // Create variable container
    const variableCntn = document.createElement("div");
    variableCntn.className = "variableCntn";

    const dataLabel = document.createElement("div");
    dataLabel.className = "data";
    dataLabel.textContent = "data";

    const nextLabel = document.createElement("div");
    nextLabel.className = "next";
    nextLabel.textContent = "next";

    variableCntn.appendChild(dataLabel);
    variableCntn.appendChild(nextLabel);
    nodeCntn.appendChild(variableCntn);

    linkList.splice(index, 0, nodeCntn);

    // Create the main div with id "arrow"
    const arrowDiv = document.createElement("div");
    arrowDiv.classList.add("arrow");

    // Create the SVG element
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    svg.setAttribute("viewBox", "0 0 25 25");

    // Create the path inside the SVG
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("style", "fill:#ffffff");
    path.setAttribute("d", "m17.5 5.999-.707.707 5.293 5.293H1v1h21.086l-5.294 5.295.707.707L24 12.499l-6.5-6.5z");
    path.setAttribute("data-name", "Right");

    // Append path to SVG, and SVG to the div
    svg.appendChild(path);
    arrowDiv.appendChild(svg);

    linkListDiv.insertBefore(arrowDiv, linkListDiv.children[index]);
    linkListDiv.insertBefore(nodeCntn, linkListDiv.children[index]);


    linkListArrows.splice(index, 0, arrowDiv);
}

function selectedNodeAnimation(index) {
    linkList[index].children[0].classList.add('pointerSelected');
    linkList[index].children[1].classList.add('addressCntnSelected');
    linkList[index].children[2].children[0].classList.add('nodeCntnDataSelected');
    linkList[index].children[2].children[1].classList.add('nodeCntnNextSelected');
}

function clickNodeAnimation(index) {
    linkList[index].children[0].classList.add('pointerClick');
    linkList[index].children[1].classList.add('addressCntnClick');
    linkList[index].children[2].children[0].classList.add('nodeCntnDataClick');
    linkList[index].children[2].children[1].classList.add('nodeCntnNextClick');
}

function unSelectedNodeAnimation(index) {
    linkList[index].children[0].classList.remove('pointerSelected');
    linkList[index].children[1].classList.remove('addressCntnSelected');
    linkList[index].children[2].children[0].classList.remove('nodeCntnDataSelected');
    linkList[index].children[2].children[1].classList.remove('nodeCntnNextSelected');
}

function unClickNodeAnimation(index) {
    linkList[index].children[0].classList.remove('pointerClick');
    linkList[index].children[1].classList.remove('addressCntnClick');
    linkList[index].children[2].children[0].classList.remove('nodeCntnDataClick');
    linkList[index].children[2].children[1].classList.remove('nodeCntnNextClick');
}

function runningCurrentCodeLine(index) {
    codeContainer.children[index].style.backgroundColor = "blue";
}

function unRunCurrentCodeLine(index) {
    codeContainer.children[index].style.backgroundColor = "#171717";
}

function clearPreviousAnimation() {
    for (let i = 0; i < linkList.length; i++) {
        unClickNodeAnimation(i);
        unSelectedNodeAnimation(i);
    }
}

// Event Listeners
createBtn.addEventListener('click', () => {
    let size = document.querySelector('#createInput').value;
    createLinkList(size);
});

insertAtTailBtn.addEventListener('click', () => {
    codeUpdater(insertAtTailInSingleLinkListCode);
    let value = document.querySelector('#insertAtTailInput').value;
    insertAtEnd(value);
});

insertAtHeadBtn.addEventListener('click', () => {
    codeUpdater(insertAtHeadInSingleLinkListCode);
    let value = document.querySelector('#insertAtHeadInput').value;
    insertAtHead(value);
})

deleteFromHeadBtn.addEventListener('click', () => {
    codeUpdater(deleteFromHeadSingleLinkListCode);
    deleteFromHead();
});

deleteFromTailBtn.addEventListener('click', () => {
    codeUpdater(deleteFromTailSingleLinkListCode);
    deleteFromTail();
})

searchBtn.addEventListener('click', () => {
    codeUpdater(searchInSingleLinkList);
    let value = document.querySelector('#searchInput').value;
    search(value);
})

updateBtn.addEventListener('click', () => {
    codeUpdater(updationInSingleLinkListCode);
    let key = document.querySelector('#updateValueInput').value;
    let newValue = document.querySelector('#updateNewValueInput').value;
    updationInLinkList(key, newValue);
})