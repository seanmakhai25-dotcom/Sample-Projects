// Get Elements
const openModalBtn =document.getElementById('addNotebtn');
console.log(openModalBtn);
const closeModalBtn = document.getElementById('closeModalbtn');
console.log(closeModalBtn);
const modal = document.getElementById('addNoteModal');
console.log(modal);

// Open Modal
openModalBtn.addEventListener('click', () => {
 modal.style.display = "block";
});

//Close Modal when the x is clicked
closeModalBtn.addEventListener('click', () => {
 modal.style.display = "none";
});

// Close Modal when clicking outside the modal content
window.addEventListener('click', (event) => {  
    console.log("Test hello world");
    if (event.target == modal) {
        modal.style.display = "none";
    }
});