// login
const loginform = document.getElementById("login-form");

if(loginform) {
    loginform.addEventListener("submit", function (e) {
        e.preventDefault();
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        const message = document.getElementById("loginMessage");
    });
    const saveuser = JSON.parse(localStorage.getItem("user"));
    console.log(test.username);
    if(saveuser) {
        document.getElementById("username").value = saveuser.username;
        document.getElementById("password").value = saveuser.password;
        return
    }
    if(
        username ===saveuser.username &&
        password === saveuser.password 
    )
    {
        alert("เข้าสู่ระบบสําเร็จ");
        message.style.color = "green"; 
    }
     setTimeout(() => {
        window.location.href = "page2.html";
      }, 1000);
    } else {
      message.textContent = "Username หรือ Password ไม่ถูกต้อง";
      message.style.color = "red";
    
  }
    

