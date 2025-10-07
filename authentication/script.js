function togglePasswordVisibility() {
  const icon = event.target;
  const input = icon.previousElementSibling;

  if (input.type === "password") {
    input.type = "text";      
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  } else {
    input.type = "password";  
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }
}
// localStorage.clear("students")

function saveInfo(event) {
  event.preventDefault();

  const id = Date.now() + Math.floor(Math.random() * 1000);
  const firstname = document.getElementById("firstname").value.trim();
  const lastname = document.getElementById("lastname").value.trim();
  const password = document.getElementById("create_password").value;
  const confirmPassword = document.getElementById("confirm_password").value;

  const passwordErrorEl = document.getElementById("passwordError");
  const successEl = document.getElementById("success");
  const radioError = document.getElementById("registrationType");
  const checkboxError = document.getElementById("checkType");

 
  if (passwordErrorEl) passwordErrorEl.textContent = "";
  if (successEl) successEl.textContent = "";
  if (radioError) radioError.textContent = "";
  if (checkboxError) checkboxError.textContent = "";

  if (firstname === "" || lastname === "" || password === "" || confirmPassword === "") {
    if (passwordErrorEl) passwordErrorEl.textContent = "Please fill all input fields";
    return;
  }

  if (password !== confirmPassword) {
    if (passwordErrorEl) passwordErrorEl.textContent = "Passwords mis-match";
    return;
  }

  const selectedRadio = document.querySelector('input[name="type"]:checked');
  if (!selectedRadio) {
    if (radioError) radioError.textContent = "Please select registration type";
    return;
  }
  const registrationType = selectedRadio.value;
  const selectedCourses = document.querySelectorAll('input[name="course"]:checked');
  if (selectedCourses.length === 0) {
    if (checkboxError) checkboxError.textContent = "Please select at least one course";
    return;
  }
  const courses = Array.from(selectedCourses).map(course => course.value);

  if(registrationType === "teacher"){
    const account = {
    id,
    firstname,
    lastname,
    password,
    role: registrationType,
    courses,
  };

  const accounts = JSON.parse(localStorage.getItem(registrationType) || "[]");
  accounts.push(account);
  localStorage.setItem(registrationType, JSON.stringify(accounts));

  if (successEl) successEl.innerText = "Registration Successful";

  }else{
    const account = {
    id,
    firstname,
    lastname,
    password,
    role: registrationType,
    courses,
  };

  const accounts = JSON.parse(localStorage.getItem(registrationType) || "[]");
  accounts.push(account);
  localStorage.setItem(registrationType, JSON.stringify(accounts));

  if (successEl) successEl.innerText = "Registration Successful";

  }

  event.target.reset();
}

const formValidation = document.getElementById("registration");
formValidation.addEventListener("submit", saveInfo);

