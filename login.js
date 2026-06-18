Email: admin@mediai.com
Password: 123456
const loginForm = document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener("submit", function(e){

        e.preventDefault();

        const email =
            document.getElementById("email").value;

        const password =
            document.getElementById("password").value;

        if(
            email === "admin@mediai.com" &&
            password === "123456"
        ){

            alert("Login Successful!");

            window.location.href =
                "dashboard.html";

        }else{

            alert(
                "Invalid Email or Password"
            );

        }

    });

}