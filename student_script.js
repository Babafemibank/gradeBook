const teacherLogin = document.getElementById("teacher_login")
teacherLogin.addEventListener("click", () => {location.href = "index.html";});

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

const form = document.getElementById("studentLoginForm");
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

 const students = JSON.parse(localStorage.getItem("Student") || "[]");
  const student = students.find(
    (stu) =>
      (stu.firstname.toLowerCase() === username.toLowerCase() ||
        stu.lastname.toLowerCase() === username.toLowerCase()) &&
     stu.password === password
  );

  if (!student) {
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
