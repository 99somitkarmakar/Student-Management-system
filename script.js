let totalStudents = 0;

document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student details
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let course = document.getElementById("course").value;
    let marks = document.getElementById("marks").value;

    // Create a new table row
    let table = document.getElementById("studentList");

    let row = table.insertRow();

    row.insertCell(0).innerText = name;
    row.insertCell(1).innerText = roll;
    row.insertCell(2).innerText = course;
    row.insertCell(3).innerText = marks;

    // Create delete button
    let deleteCell = row.insertCell(4);

    let btn = document.createElement("button");

    btn.innerText = "Delete";
    btn.className = "delete-btn";

    btn.onclick = function() {
        row.remove();

        totalStudents--;

        document.getElementById("total").innerText = totalStudents;
    };

    deleteCell.appendChild(btn);

    // Update total students
    totalStudents++;

    document.getElementById("total").innerText = totalStudents;

    // Clear form
    document.getElementById("studentForm").reset();

});