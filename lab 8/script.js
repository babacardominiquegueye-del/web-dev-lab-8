const form = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const bioInput = document.getElementById("bio");
const newsletterInput = document.getElementById("newsletter");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const ageError = document.getElementById("ageError");
const profileResult = document.getElementById("profileResult");

form.addEventListener("submit", function(event) {
  event.preventDefault();
  let valid = true;

  nameError.textContent = "";
  emailError.textContent = "";
  ageError.textContent = "";

  
  if (nameInput.value.trim().length < 3) {
    nameError.textContent = "Name must be at least 3 characters long.";
    valid = false;
  }


  if (emailInput.value.trim() === "") {
    emailError.textContent = "Email is required.";
    valid = false;
  }

  
  const age = parseInt(ageInput.value);
  if (isNaN(age) || age < 13 || age > 120) {
    ageError.textContent = "Age must be between 13 and 120.";
    valid = false;
  }

  
  if (valid) {
    const profileHTML = `
      <div class="profile">
        <h2>Profile Created Successfully!</h2>
        <p><strong>Name:</strong> ${nameInput.value}</p>
        <p><strong>Email:</strong> ${emailInput.value}</p>
        <p><strong>Age:</strong> ${ageInput.value}</p>
        <p><strong>Bio:</strong> ${bioInput.value || "No bio provided"}</p>
        <p><strong>Subscribed to newsletter:</strong> ${newsletterInput.checked ? "Yes" : "No"}</p>
      </div>
    `;
    profileResult.innerHTML = profileHTML;
    form.reset(); 
  }
});
