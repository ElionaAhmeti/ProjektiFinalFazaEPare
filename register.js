const registerForm = document.getElementById("registerForm");

if (registerForm) {

registerForm.addEventListener("submit", function(event) {

event.preventDefault();

const password = document.getElementById("registerPassword").value;
const confirmPassword = document.getElementById("confirmPassword").value;

if (password !== confirmPassword) {
alert("Fjalëkalimet nuk përputhen!");
return;
}

alert("Regjistrimi u krye me sukses!");

registerForm.reset();

});

}
