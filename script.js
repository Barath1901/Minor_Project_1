// Get form and table
const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

// Display students
function renderTable() {
  studentTable.innerHTML = "";
  students.forEach((student, index) => {
    const row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.course}</td>
        <td>
          <button class="edit" onclick="editStudent(${index})">Edit</button>
          <button class="delete" onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>
    `;
    studentTable.innerHTML += row;
  });
}

// Add or Update student
studentForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const roll = document.getElementById("roll").value;
  const course = document.getElementById("course").value;

  if (editIndex === null) {
    students.push({ name, roll, course });
  } else {
    students[editIndex] = { name, roll, course };
    editIndex = null;
  }

  localStorage.setItem("students", JSON.stringify(students));
  studentForm.reset();
  renderTable();
});

// Edit student
function editStudent(index) {
  const student = students[index];
  document.getElementById("name").value = student.name;
  document.getElementById("roll").value = student.roll;
  document.getElementById("course").value = student.course;
  editIndex = index;
}

// Delete student
function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  renderTable();
}

// Initial render
renderTable();
