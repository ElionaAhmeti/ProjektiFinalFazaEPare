const showStudentForm = document.getElementById("showStudentForm");

const cancelStudentForm = document.getElementById("cancelStudentForm");

const studentForm = document.getElementById("studentForm");

const studentTableBody = document.getElementById("studentTableBody");

const searchStudent = document.getElementById("searchStudent");

const noStudents = document.getElementById("noStudents");


if (showStudentForm && studentForm) {
showStudentForm.addEventListener("click", function() {
studentForm.hidden = false;
});
}

if (cancelStudentForm && studentForm) {
cancelStudentForm.addEventListener("click", function() {
studentForm.hidden = true;
studentForm.reset();
});
}

if (studentForm && studentTableBody) {

studentForm.addEventListener("submit", function(event) {
event.preventDefault();

const emri = document.getElementById("studentName").value.trim();
const email = document.getElementById("studentEmail").value.trim();
const programi = document.getElementById("studentProgram").value;
const viti = document.getElementById("studentYear").value;
const statusi = document.getElementById("studentStatus").value;
const numri = studentTableBody.rows.length + 1;

const rreshti = document.createElement("tr");

const teDhenat = [
numri,
emri,
email,
programi,
viti
];

teDhenat.forEach(function(teDhene) {
const qeliza = document.createElement("td");
qeliza.textContent = teDhene;
rreshti.appendChild(qeliza);
});

const statusCell = document.createElement("td");
const status = document.createElement("span");

status.className = "status";

if(statusi === "Joaktiv"){
    status.classList.add("inactive");
}
status.textContent = "Aktiv";


statusCell.appendChild(status);
rreshti.appendChild(statusCell);

studentTableBody.appendChild(rreshti);

document.getElementById("studentMessage").textContent =
"Studenti u shtua me sukses!";

studentForm.reset();
studentForm.hidden = true;

filtroStudentet();
});
}


// Kerkimi i studentit
function filtroStudentet() {

if (!studentTableBody || !searchStudent) {
return;
}

const kerkimi = searchStudent.value.toLowerCase();
const rreshtat = studentTableBody.querySelectorAll("tr");

let numriRezultateve = 0;

rreshtat.forEach(function(rreshti) {

const teksti = rreshti.textContent.toLowerCase();

if (teksti.includes(kerkimi)) {
rreshti.style.display = "";
numriRezultateve++;
} else {
rreshti.style.display = "none";
}

});

if (noStudents) {
noStudents.hidden = numriRezultateve !== 0;
}
}

if (searchStudent) {
searchStudent.addEventListener("input", filtroStudentet);
}


