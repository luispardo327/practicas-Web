
let add = document.getElementById('add');
add.addEventListener('click', addList)
let newList = document.getElementById('newList');
let countCompleted = document.getElementById('countCompleted');
let countUnCompleted = document.getElementById('countUncompleted');

function addList() {
    let textInput = document.getElementById('myText').value;

    let newElement = document.createElement('li');

    newElement.textContent =  textInput;

    newList.appendChild(newElement);
    
    newElement.style.color = 'white';
    newElement.style.backgroundColor = 'blue';
    newElement.style.borderRadius = '8px';
    newElement.style.width = 'maxContent';
    newElement.style.height = 'maxContent';
    newElement.style.gridRow = '4/5';
    newElement.style.padding = '10px';
    newElement.style.listStyle = 'none';







 }