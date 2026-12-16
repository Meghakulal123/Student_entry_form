document.getElementById("studentForm").addEventListener("submit", function(e){
  e.preventDefault();
  let name = document.getElementById("name").value;
  let usn = document.getElementById("usn").value;
  let course = document.getElementById("course").value;
  let phone = document.getElementById("phone").value;
  let email = document.getElementById("email").value;

  let table = document.getElementById("studentTable");
  let row = table.insertRow();
  row.insertCell(0).innerText = name;
  row.insertCell(1).innerText = usn;
  row.insertCell(2).innerText = course;
  row.insertCell(3).innerText = phone;
  row.insertCell(4).innerText = email;

  alert("Student Added Successfully!");
  this.reset();
});