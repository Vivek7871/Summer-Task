function showDetails(){

    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let course = document.getElementById("course").value.trim();

    if(name === "" || age === "" || course === ""){
        alert("Please fill all fields.");
        return;
    }

    document.getElementById("card").innerHTML = `
        <div class="student-card">
            <h3>Student Details</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Age:</strong> ${age}</p>
            <p><strong>Course:</strong> ${course}</p>
        </div>
    `;

    // Clear inputs
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}