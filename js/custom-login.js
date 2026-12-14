function onFormSubmit(event) {
event.preventDefault();
const data = new FormData(event.target);
const dataObject = Object.fromEntries(data.entries());
console.log(dataObject);

const name = dataObject.name;
const email = dataObject.email;
const password = dataObject.password;    
    
const sentence = `Welcome, ${name}! You are logged in!`;
let login = document.createElement("p");
  login.textContent = sentence;
    container.appendChild(login);
    
form.reset();
form.style.display = "none";
    
}
form.addEventListener("submit", onFormSubmit);
const container = document.querySelector(".container");
console.log("container", container);

