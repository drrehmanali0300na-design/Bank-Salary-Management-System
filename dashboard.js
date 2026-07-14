/* ==========================================================
                DASHBOARD PAGE - PART 2
========================================================== */

// ======================================
// ELEMENTS
// ======================================

const greeting = document.getElementById("greeting");
const currentDate = document.getElementById("currentDate");

const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");

const dashboardCards = document.querySelectorAll(".dashboard-card");

// ======================================
// GREETING MESSAGE
// ======================================

if(greeting){

    const hour = new Date().getHours();

    if(hour < 12){

        greeting.innerHTML = "☀️ Good Morning, Admin";

    }

    else if(hour < 18){

        greeting.innerHTML = "🌤️ Good Afternoon, Admin";

    }

    else{

        greeting.innerHTML = "🌙 Good Evening, Admin";

    }

}

// ======================================
// CURRENT DATE
// ======================================

if(currentDate){

    const today = new Date();

    currentDate.innerHTML = today.toDateString();

}

// ======================================
// MOBILE SIDEBAR
// ======================================

if(menuToggle && sidebar){

    menuToggle.addEventListener("click",function(){

        sidebar.classList.toggle("active-sidebar");

    });

}

// ======================================
// DASHBOARD CARD HOVER EFFECT
// ======================================

dashboardCards.forEach(function(card){

    card.addEventListener("mouseenter",function(){

        this.style.transform = "translateY(-6px)";

    });

    card.addEventListener("mouseleave",function(){

        this.style.transform = "translateY(0px)";

    });

});

// ======================================
// ACTIVE MENU HIGHLIGHT
// ======================================

const menuItems = document.querySelectorAll(".menu li");

menuItems.forEach(function(item){

    item.addEventListener("click",function(){

        menuItems.forEach(function(menu){

            menu.classList.remove("active");

        });

        this.classList.add("active");

    });

});

// ======================================
// SIMPLE NOTIFICATION
// ======================================

const notificationBtn = document.querySelector(".icon-btn");

if(notificationBtn){

    notificationBtn.addEventListener("click",function(){

        console.log("Notification Clicked");

    });

}