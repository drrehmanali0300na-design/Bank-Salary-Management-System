/* ==========================================================
                LOGIN PAGE - PART 1
========================================================== */

// ======================================
// ELEMENTS
// ======================================

const username = document.getElementById("username");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const togglePassword = document.getElementById("togglePassword");

// ======================================
// SHOW / HIDE PASSWORD
// ======================================

if(togglePassword && password){

    togglePassword.addEventListener("click",function(){

        if(password.type === "password"){

            password.type = "text";

            togglePassword.classList.remove("fa-eye");
            togglePassword.classList.add("fa-eye-slash");

        }

        else{

            password.type = "password";

            togglePassword.classList.remove("fa-eye-slash");
            togglePassword.classList.add("fa-eye");

        }

    });

}

// ======================================
// LOGIN DETAILS
// ======================================

const adminUsername = "admin";
const adminPassword = "123456";

// ======================================
// LOGIN FUNCTION
// ======================================

function loginSystem(){

    if(!username || !password) return;

    const user = username.value.trim();
    const pass = password.value.trim();

    if(user === "" || pass === ""){

        alert("Please fill all fields.");
        return;

    }

    if(user === adminUsername && pass === adminPassword){

        loginBtn.innerHTML = "Logging In...";
        loginBtn.disabled = true;

        setTimeout(function(){

            window.location.href = "dashboard.html";

        },1000);

    }

    else{

        alert("Invalid Username or Password");

    }

}

// ======================================
// LOGIN BUTTON
// ======================================

if(loginBtn){

    loginBtn.addEventListener("click",loginSystem);

}

// ======================================
// ENTER KEY LOGIN
// ======================================

document.addEventListener("keydown",function(e){

    if(e.key === "Enter"){

        loginSystem();

    }

});
/* ==========================================================
                LOGIN PAGE - PART 1
========================================================== */

// ======================================
// ELEMENTS
// ======================================

const username = document.getElementById("username");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");
const togglePassword = document.getElementById("togglePassword");

// ======================================
// SHOW / HIDE PASSWORD
// ======================================

if(togglePassword && password){

    togglePassword.addEventListener("click",function(){

        if(password.type === "password"){

            password.type = "text";

            togglePassword.classList.remove("fa-eye");
            togglePassword.classList.add("fa-eye-slash");

        }

        else{

            password.type = "password";

            togglePassword.classList.remove("fa-eye-slash");
            togglePassword.classList.add("fa-eye");

        }

    });

}

// ======================================
// LOGIN DETAILS
// ======================================

const adminUsername = "admin";
const adminPassword = "123456";

// ======================================
// LOGIN FUNCTION
// ======================================

function loginSystem(){

    if(!username || !password) return;

    const user = username.value.trim();
    const pass = password.value.trim();

    if(user === "" || pass === ""){

        alert("Please fill all fields.");
        return;

    }

    if(user === adminUsername && pass === adminPassword){

        loginBtn.innerHTML = "Logging In...";
        loginBtn.disabled = true;

        setTimeout(function(){

            window.location.href = "dashboard.html";

        },1000);

    }

    else{

        alert("Invalid Username or Password");

    }

}

// ======================================
// LOGIN BUTTON
// ======================================

if(loginBtn){

    loginBtn.addEventListener("click",loginSystem);

}

// ======================================
// ENTER KEY LOGIN
// ======================================

document.addEventListener("keydown",function(e){

    if(e.key === "Enter"){

        loginSystem();

    }

});