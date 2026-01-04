const API = 'https://sims-backend-2kr1.onrender.com/students';


const form = document.getElementById('studentForm');
const table = document.getElementById('studentTable');
const search = document.getElementById('search');


form.onsubmit = async e => {
e.preventDefault();


const student = {
studentId: studentId.value,
fullName: fullName.value,
gender: gender.value,
gmail: gmail.value,
program: program.value,
year: year.value,
university: university.value
};


await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(student) });
loadStudents();
form.reset();
};


async function loadStudents() {
const res = await fetch(API);
const data = await res.json();
display(data);
}


function display(data) {
table.innerHTML = '';
data.filter(s => s.fullName.toLowerCase().includes(search.value.toLowerCase()))
.forEach(s => {
table.innerHTML += `<tr>
<td>${s.studentId}</td>
<td>${s.fullName}</td>
<td>${s.gender}</td>
<td>${s.program}</td>
<td><button onclick="del('${s.studentId}')" class="btn btn-danger btn-sm">Delete</button></td>
</tr>`;
});
}


async function del(id) {
await fetch(`${API}/${id}`, { method: 'DELETE' });
loadStudents();
}


search.oninput = loadStudents;
loadStudents();
