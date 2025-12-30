const toDoList = document.getElementById("to-do");
const productList = document.getElementById("product-list");
const threeApplications = document.getElementById("three-applications");
const submit = document.getElementById("submit");

toDoList.addEventListener("click", () => {
  window.location = "../../Task2/todo.html";
});

productList.addEventListener("click", () => {
  window.location = "../productFilter/productFilter.html";
});

threeApplications.addEventListener("click", () => {
  window.location = "../../Task3/index.html";
});

submit.addEventListener("click", () => {
  if (!input) {
    alert("Please fill required fields");
  }
  alert("Message Sent Successfully");
});
