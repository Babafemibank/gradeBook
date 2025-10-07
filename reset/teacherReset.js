const resetTeacher = document.getElementById("teacherReset")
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
resetTeacher.addEventListener("submit",(event)=>{
    event.preventDefault()
    const username = document.getElementById("username").value
    const password = document.getElementById("newPassword").value
    const loginMsg = document.getElementById("message")
     const confirmPassword = document.getElementById("confirmPassword").value
     if(username ===""|| password ===""||confirmPassword ===""){
         loginMsg.textContent =
      "Please fill all input field"
      return;
     }
     if(password !== confirmPassword){
         loginMsg.textContent =
      "password mis-match"
      return;
     }
     const db = JSON.parse(localStorage.getItem("Teacher")||"[]")
const resetPsw = db.find(user =>
  user.firstname.toLowerCase() === username.toLowerCase() ||
  user.lastname.toLowerCase() === username.toLowerCase()
);


if(!resetPsw){
    loginMsg.textContent =
      "Invalid credentials";
    return;
}else{
   resetPsw.password = password;
localStorage.setItem("Teacher", JSON.stringify(db));
    loginMsg.textContent =
      "Password changed Successfully";
      loginMsg.style.color = "green"
  }
})


