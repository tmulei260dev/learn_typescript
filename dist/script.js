const form = document.getElementById("userForm");
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const weightInput = document.getElementById("weight");
const outputField = document.getElementById("output");
form.addEventListener("submit", function (event) {
    event.preventDefault();
    const firstName = firstNameInput.value;
    const lastName = lastNameInput.value;
    const weight = Number(weightInput.value);
    outputField.value = `Hello ${firstName} ${lastName}, you are ${weight} kgs heavy`;
});
export {};
//# sourceMappingURL=script.js.map