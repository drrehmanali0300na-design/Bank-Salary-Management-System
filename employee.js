/* ==========================================================
                EMPLOYEE PAGE - PART 3
             ADD EMPLOYEE MODAL SYSTEM
========================================================== */

// ==========================================================
// ELEMENTS
// ==========================================================

const addEmployeeBtn = document.getElementById("addEmployeeBtn");
const employeeModal = document.getElementById("employeeModal");

const closeModal = document.getElementById("closeModal");
const cancelModal = document.getElementById("cancelModal");

// ==========================================================
// OPEN MODAL
// ==========================================================

if(addEmployeeBtn && employeeModal){

    addEmployeeBtn.addEventListener("click",function(){

        employeeModal.classList.add("show");

    });

}

// ==========================================================
// CLOSE MODAL (X BUTTON)
// ==========================================================

if(closeModal){

    closeModal.addEventListener("click",function(){

        employeeModal.classList.remove("show");

    });

}

// ==========================================================
// CANCEL BUTTON
// ==========================================================

if(cancelModal){

    cancelModal.addEventListener("click",function(){

        employeeModal.classList.remove("show");

    });

}

// ==========================================================
// CLOSE WHEN CLICK OUTSIDE
// ==========================================================

window.addEventListener("click",function(e){

    if(e.target === employeeModal){

        employeeModal.classList.remove("show");

    }

});

// ==========================================================
// CLOSE WITH ESC KEY
// ==========================================================

document.addEventListener("keydown",function(e){

    if(e.key === "Escape"){

        employeeModal.classList.remove("show");

    }

});