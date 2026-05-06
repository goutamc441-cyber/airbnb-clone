const searchInput = document.querySelector("input");

searchInput.addEventListener("keyup", () => {

  let value = searchInput.value.toLowerCase();

  let cards = document.querySelectorAll(".card");

  cards.forEach((card) => {

    let title = card.querySelector("h3").innerText.toLowerCase();

    if(title.includes(value)){
      card.style.display = "block";
    }

    else{
      card.style.display = "none";
    }

  });

});

let hearts = document.querySelectorAll(".heart");

hearts.forEach((heart) => {

  heart.addEventListener("click", () => {

    if(heart.innerHTML == "❤️"){
      heart.innerHTML = "🤍";
    }

    else{
      heart.innerHTML = "❤️";
    }

  });

});

// let allCards = document.querySelectorAll(".card");
// let popup = document.getElementById("popup");
// let closeBtn = document.getElementById("close");

// allCards.forEach((card)=>{
//   card.addEventListener("click", ()=>{
//     popup.style.display = "flex";
//   });
// });

// closeBtn.addEventListener("click", ()=>{
//   popup.style.display = "none";
// });

let allCards = document.querySelectorAll(".card");
let popup = document.getElementById("popup");
let closeBtn = document.getElementById("close");
let roomTitle = document.getElementById("roomTitle");

allCards.forEach((card)=>{
  card.addEventListener("click", ()=>{

    let roomName = card.querySelector("h3").innerText;

    roomTitle.innerHTML = "Book " + roomName;

    popup.style.display = "flex";
  });
});

closeBtn.addEventListener("click", ()=>{
  popup.style.display = "none";
});

let bookBtn = document.querySelector(".popup-content button");

bookBtn.addEventListener("click", ()=>{

  bookBtn.innerHTML = "Booking Successful ✅";

});

let loginBtn = document.getElementById("loginBtn");
let loginPopup = document.getElementById("loginPopup");
let closeLogin = document.getElementById("closeLogin");

loginBtn.addEventListener("click", ()=>{
  loginPopup.style.display = "flex";
});

closeLogin.addEventListener("click", ()=>{
  loginPopup.style.display = "none";
});
let submitBtn = document.querySelector(".login-content button");

submitBtn.addEventListener("click", ()=>{

  submitBtn.innerHTML = "Welcome User ✅";

});

let darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", ()=>{

  document.body.classList.toggle("dark");

});

let userName = document.getElementById("userName");
let welcomeUser = document.getElementById("welcomeUser");
let loginSubmit = document.querySelector(".login-content button");

loginSubmit.addEventListener("click", ()=>{

  welcomeUser.innerHTML = "Hello, " + userName.value + " 👋";

  loginPopup.style.display = "none";

});