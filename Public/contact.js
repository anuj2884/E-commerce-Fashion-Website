let searchbar = document.querySelector('#search-bar');
let searchbox = document.querySelector('.search-box');
let shop = document.querySelector('#shop-cart');
let shopcart = document.querySelector('.shopping-cart');
let menubar = document.querySelector('#menu-bar');
let mynav = document.querySelector('.navbar');


searchbar.onclick = () =>{
    searchbox.classList.toggle('active')
}
shop.onclick = () =>{
    shopcart.classList.toggle('active');
}
menubar.onclick = () =>{
    mynav.classList.toggle('active');
}
  document.getElementById('menu-bar').addEventListener('click', function() {
    const navbar = document.querySelector('.navbar');
    navbar.classList.toggle('active');
});

// //popup
// function openPopup() {
//     document.getElementById("popup").style.display = "block";
//     startCountdown(); 
// }

// function closePopup() {
//     document.getElementById("popup").style.display = "none";
// }

// function startCountdown() {
//     var saleEndDate = new Date("Oct 31, 2024 23:59:59").getTime();

//     var timer = setInterval(function() {
//         var now = new Date().getTime();
//         var timeLeft = saleEndDate - now;

        
//         var days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
//         var hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//         var minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
//         var seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

//         document.getElementById("countdown").innerHTML = days + "d " + hours + "h "
//         + minutes + "m " + seconds + "s ";

   
//         if (timeLeft < 0) {
//             clearInterval(timer);
//             document.getElementById("countdown").innerHTML = "SALE ENDED";
//         }
//     }, 1000);
// }

// window.onload = function() {
//     openPopup();
// };

// Messages
document.addEventListener("DOMContentLoaded", () => {
    document.querySelector("#contact-form").addEventListener("submit", async function (event) {
        event.preventDefault(); 

        let formData = {
            name: document.querySelector("input[name='name']").value.trim(),
            email: document.querySelector("input[name='email']").value.trim(),
            subject: document.querySelector("input[name='subject']").value.trim(),
            message: document.querySelector("textarea[name='message']").value.trim(),
        };

        console.log("Form Data:", formData); // Debugging log

        try {
            let response = await fetch("/submit-message", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            let result = await response.json();
            console.log("Server Response:", result); 

            if (response.ok) {
                alert(result.message);
                document.querySelector("form").reset();
            } else {
                alert(result.error);
            }
        } catch (error) {
            console.error("Fetch Error:", error);
            alert("Something went wrong!");
        }
    });
});


const token = localStorage.getItem("token");

if (token) {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const email = payload.email || "User";

    const firstLetter = email.charAt(0).toUpperCase();

    const avatar = document.getElementById("user-avatar");
    avatar.style.display = "flex";
    avatar.textContent = firstLetter;

      // Show Admin link if role is admin
      if (payload.role === "admin") {
        const adminLink = document.getElementById("admin-link");
        if (adminLink) {
            adminLink.href = "/admin";
            adminLink.style.display = "inline-block";
        }
    }
}




