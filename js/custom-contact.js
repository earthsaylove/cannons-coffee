function onFormSubmit(event) {
event.preventDefault();
const data = new FormData(event.target);
const dataObject = Object.fromEntries(data.entries());
console.log(dataObject);

const name = dataObject.name;
const email = dataObject.email;
const phone = dataObject.phone;
const contactmsg = dataObject.contactmsg;
    
const sentence = `Thanks for reacning out, ${name}! One of our team members will get back to you shortly!`;
let contact = document.createElement("p");
inquiry.textContent = sentence;
    container.appendChild(contact);

    form.reset();
    form.style.display = "none";
}
form.addEventListener("submit", onFormSubmit);
const container = document.querySelector(".container");
console.log("container", container);
