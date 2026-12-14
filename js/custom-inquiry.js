function onFormSubmit(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  const dataObject = Object.fromEntries(data.entries());
  console.log(dataObject);

  const name = dataObject.name;
  const email = dataObject.email;
  const phone = dataObject.phone;
  const comment = dataObject.comment;
  const flavor = dataObject.flavor;
  const routing = dataObject.routing;
    form.reset();

  const sentence = `Thank you Thank ${name}! We appreciate your interest in ${routing}. Your favorite coffee flavor is ${flavor} and your comments are ${comment}. We will soon contact you at ${email} or ${phone}.`;
  let inquiry = document.createElement("p");
  inquiry.textContent = sentence;
  container.appendChild(inquiry);

  form.reset();
  form.style.display = "none";
}


form.addEventListener("submit", onFormSubmit);
const container = document.querySelector(".container");
console.log("container", container);
