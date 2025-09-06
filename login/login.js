window.addEventListener("load", () => {

    const eye = document.getElementById("eye-container");
    const pwd_input = document.getElementById("pwd-input");

    eye.addEventListener("click", () => {
        if(pwd_input.type === "password"){
            pwd_input.type = "text";
            eye.innerHTML = '<i data-lucide="eye-off"></i>';
        } else{
            pwd_input.type = "password";
            eye.innerHTML = '<i data-lucide="eye"></i>';;
        }

        lucide.createIcons();
    });

});