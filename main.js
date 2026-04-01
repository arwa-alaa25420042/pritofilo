document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault(); 
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let error = document.getElementById("error");

    if (name === "" || email === "") {
        error.textContent = "Please fill all fields";
        error.style.color = "red";
    } else {
        error.textContent = "Form submitted successfully!";
        error.style.color = "green";
    }
});


let btn = document.getElementById("toggleMode");

// تحميل الوضع
if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark-mode");
  btn.innerHTML = "☀️";
}

// عند الضغط
btn.onclick = function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("mode", "dark");
    btn.innerHTML = "☀️";
  } else {
    localStorage.setItem("mode", "light");
    btn.innerHTML = "🌙";
  }
};