console.log("JavaScript is connected!");

const studentForm = document.getElementById("studentForm");

const nameInput = document.getElementById("name");
const branchInput = document.getElementById("branch");
const yearInput = document.getElementById("year");

const studentsList = document.getElementById("studentsList");

// Add student
studentForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = nameInput.value;
  const branch = branchInput.value;
  const year = yearInput.value;

  const studentData = {
    name: name,
    branch: branch,
    year: Number(year),
  };

  const response = await fetch("/api/students", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(studentData),
  });

  const result = await response.json();

  console.log(result);

  studentForm.reset();

  loadStudents();
});

// Load students
async function loadStudents() {
  const response = await fetch("/api/students");

  const students = await response.json();

  studentsList.innerHTML = "";

  students.forEach(function (student) {
    const row = document.createElement("tr");

    row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.branch}</td>
            <td>${student.year}</td>
        `;

    studentsList.appendChild(row);
  });
}

// Load students when page opens
loadStudents();
