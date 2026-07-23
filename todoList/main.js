


//capturo el boton con add
let add = document.getElementById('add');
// esto es para gestionar el click en add ojo no olvidar 
add.addEventListener('click', addList)

// capturo el ul del html para manipular la lista ordenada 
let newList = document.getElementById('newList');

// se supopne que aca debo capturar si se marca un checkbpox si la tarea esta completada o no 

let countCompleted = document.getElementById('countCompleted');
let countUnCompleted = document.getElementById('countUncompleted');

//funcion al hacer click en el boton add
function addList() {

    let textInput = document.getElementById('myText').value;
    document.getElementById('myText').value = '';
   
   
    // aqui el js crea el nuevo elemento html li (lista)
    let newElement = document.createElement('li');
    newList.appendChild(newElement);
    newElement.classList.add('newElement');


    //agrego un checkbox (la cajita para marcar y desmarcar)
    let checkbox = document.createElement('input');
    checkbox.type ='checkbox';
    newElement.appendChild(checkbox);

    
    // agregar un elemento p para que sean dos elementos 
    let newElementParagraph = document.createElement('p');
    newElementParagraph.textContent = textInput;
    newElement.appendChild(newElementParagraph);
    newElementParagraph.classList.add('task-text');


    // agregar los dos botones para eleminar y editar aqui si es un reto editar no me se la logica 

    let deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'delete';
    newElement.appendChild(deleteButton);
    deleteButton.classList.add('btn-delete');


    // boton de editar
    let editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.textContent = 'edit';
    newElement.appendChild(editButton);
    editButton.classList.add('btn-edit');

 }