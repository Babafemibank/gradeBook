
const studentLogin = document.getElementById("student_login");
studentLogin.addEventListener("click", () => {
  location.href = "student_login.html";
});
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

const form = document.getElementById("teacherLoginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginMsg = document.getElementById("loginMessage");





form.addEventListener("submit", function (event) {
  event.preventDefault();

  loginMsg.textContent = ""
  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (username === "" || password === "") {
    loginMsg.textContent = "Please fill all fields.";
    return;
  }

 const teachers = JSON.parse(localStorage.getItem("Teacher") || "[]");
  const teacher = teachers.find(
    (t) =>
      (t.firstname.toLowerCase() === username.toLowerCase() ||
        t.lastname.toLowerCase() === username.toLowerCase()) &&
      t.password === password
  );

  if (!teacher) {
    loginMsg.textContent =
      "Invalid credentials";
    return;
  }else{
    loginMsg.textContent =
      "Success";
      loginMsg.style.color = "green"
  }

  form.reset();
});
