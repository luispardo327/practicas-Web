


//capturo el boton con add
 let add = document.getElementById('add');
// esto es para gestionar el click en add ojo no olvidar 
add.addEventListener('click', addList)

let myText = document.getElementById('myText');

 myText.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        add.click(); // Simula el clic en tu botón 'add'
    }
});

// capturo el ul del html para manipular la lista ordenada 
let newList = document.getElementById('newList');

// se supopne que aca debo capturar si se marca un checkbpox si la tarea esta completada o no 

let countCompleted = document.getElementById('countCompleted');
let countUnCompleted = document.getElementById('countUnCompleted');


// variables para verificar si la tarea esta cpmpleta y si no lo esta 
let taskCompleted = 0;
let taskUnCompleted = 0;


//funcion al hacer click en el boton add
function addList() {
    let textInput = document.getElementById('myText').value.trim();
   
    if(textInput === ""){
      myText.placeholder = "no se admite un texto vacio"
      return
    }


    myText.placeholder = "Escribe una tarea...";
   
    document.getElementById('myText').value = '';


    // aqui el js crea el nuevo elemento html li (lista)
    let newElement = document.createElement('li');
    newElement.classList.add('newElement');


    //agrego un checkbox (la cajita para marcar y desmarcar)
    let checkbox = document.createElement('input');
    checkbox.type ='checkbox';
 //   checkbox.addEventListener('change', countDisplay())
    
 
    
    
    // agregar un elemento p para que sean dos elementos 
    let newElementParagraph = document.createElement('p');
    newElementParagraph.textContent = textInput;
    newElementParagraph.classList.add('task-text');


    // agregar los dos botones para eleminar y editar aqui si es un reto editar no me se la logica 

    let deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.textContent = 'delete';
    deleteButton.classList.add('btn-delete');

    // seccion para gestionar el boton para borrar
    deleteButton.addEventListener("click", (evento) =>{

      if(checkbox.checked){
        taskCompleted-- 
        countCompleted.textContent = taskCompleted;
      }else{
        taskUnCompleted-- 
        countUnCompleted.textContent = taskUnCompleted;
      }
      newElement.remove();
    });

    // boton de editar
    let editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.textContent = 'edit';
    editButton.classList.add('btn-edit');

    // seccion para gestionar el boton para editar
    editButton.addEventListener("click", (evento) =>{
      if (newElementParagraph.contentEditable !== "true") {
        newElementParagraph.contentEditable = "true";
        editButton.textContent = "Save";
    } else {
        newElementParagraph.contentEditable = "false";
        editButton.textContent = "edit";
    }
    });

    // seccion para el evento de la casilla marcada y desmarcada 


    taskUnCompleted++;
    countUnCompleted.textContent = taskUnCompleted;

    checkbox.addEventListener("change", (evento) => {
    if (evento.target.checked) {
        taskCompleted++
        countCompleted.textContent = taskCompleted;
        taskUnCompleted-- 
        countUnCompleted.textContent = taskUnCompleted;
        // nombre del clase de css subrayado activo
        newElementParagraph.classList.add('active-underlining'); 
    } else {
      taskCompleted--;
      countCompleted.textContent = taskCompleted;
      taskUnCompleted++;
      countUnCompleted.textContent = taskUnCompleted;
      newElementParagraph.classList.remove('active-underlining');
    }
  });



    // armamos la caja (en este caso la lista que contiene el texto la casilla de marcar y desmarcar y los botones para editar y borrar la lista)
    newElement.appendChild(checkbox);
    newElement.appendChild(newElementParagraph);
    newElement.appendChild(deleteButton);
    newElement.appendChild(editButton);

    //creamos la lista 
    newList.appendChild(newElement);

 }