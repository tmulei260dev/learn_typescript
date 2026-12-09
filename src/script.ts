const form = document.getElementById("userForm") as HTMLFormElement;
const firstNameInput = document.getElementById("firstName") as HTMLInputElement;
const lastNameInput = document.getElementById("lastName") as HTMLInputElement;
const weightInput = document.getElementById("weight") as HTMLInputElement;
const outputField = document.getElementById("output") as HTMLInputElement;

form.addEventListener("submit", function (event: SubmitEvent): void {
  event.preventDefault();

  const firstName: string = firstNameInput.value;
  const lastName: string = lastNameInput.value;
  const weight: number = Number(weightInput.value);

  outputField.value = `Hello ${firstName} ${lastName}, you are ${weight} kgs heavy`;
});