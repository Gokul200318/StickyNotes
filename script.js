const addNoteButton = document.querySelector('.add-note');
const notesContainer = document.querySelector('.notes-container');

document.addEventListener('DOMContentLoaded',loadNotes)

addNoteButton.addEventListener('click',()=>addNewNote("Write your note here..."));

function addNewNote(content){
    const note = document.createElement('div');
    note.classList.add('note');
    note.style.backgroundColor=getRandomColor();

    note.innerHTML=`<textarea>${content}</textarea>
    <button class="delete-note">X</button>`

    const textarea = note.querySelector('textarea');
    const deleteButton = note.querySelector('.delete-note');
    
    textarea.addEventListener('focus',()=>{
        if(textarea.value==="Write your note here..."){
            textarea.value='';
        }
    })

    deleteButton.addEventListener('click',()=>{
        note.remove();
        saveNotes();
    })

    textarea.addEventListener('input',saveNotes);

    notesContainer.appendChild(note);
    saveNotes();
}

function saveNotes(){
    const notes = [...document.querySelectorAll('.note textarea')].map(note => note.value);
    localStorage.setItem('stickyNotes',JSON.stringify(notes));
}

function loadNotes(){
    JSON.parse(localStorage.getItem('stickyNotes') || '[]').forEach(addNewNote);
}

function getRandomColor(){
    const colors = ["#ffb6c1","#ffd700","90EE90","#87CEEB","#FFA07A","#DA70D6"]
    return colors[Math.floor(Math.random()*colors.length)]
}