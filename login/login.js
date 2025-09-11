window.addEventListener("load", () => {

    const eyes = document.querySelectorAll("#eye-container");

    eyes.forEach(eye => {

        const container = eye.closest("#eye-anchor");
        const input = container.querySelector("input");

        eye.addEventListener("click", () => {
            if (input.type === "password") {
                input.type = "text";
                eye.innerHTML = '<i data-lucide="eye-off"></i>';
            } else {
                input.type = "password";
                eye.innerHTML = '<i data-lucide="eye"></i>';;
            }

            lucide.createIcons();
        });
    });

    const pwd_reg = document.getElementById("pwd-reg");
    //Regexes for length, uppercase and lowercase, number, special characters 
    const regexes = [/^.{8,}$/, /(?=.*[a-z])(?=.*[A-Z])/, /[0-9]/, /[.!$%&@#*+]/];

    let shown = false;

    pwd_reg.addEventListener("input", (e) => {

        if(!shown && e.target.value.length > 0){
            shown = true;
            document.getElementById("reqBox").classList.remove('opacity-0', '-translate-y-2', 'h-0');
        }

        let valid = [];
        var pwd = e.target.value;
        for (const [i, r] of regexes.entries()) {
            valid[i] = r.test(pwd);
            if (valid[i]) {
                document.getElementById(`pwd-li-${i}`).innerHTML = '<i data-lucide="check" class="text-green-500 inline w-4"></i>';
            } else {
                document.getElementById(`pwd-li-${i}`).innerHTML = '<i data-lucide="x" class="text-red-500 inline w-4"></i>';
            }
            lucide.createIcons();
        }

    });

    const login_form = document.getElementById("login-form");
    login_form.addEventListener("submit", async (e) => {

        e.preventDefault();
        const formData = new FormData(login_form);
        const res = await fetch("/php/account/login.php", {
            method: "POST",
            body: formData
        });

        const data = await res.json();
        if(data.success){
            console.log("Login riuscito! User: ", data.user);
        } else{
            console.error("Errore nel login: ", data.message)
        }
    });

    const reg_form = document.getElementById("registration-form");
    reg_form.addEventListener("submit", async (e) => {

        e.preventDefault();
        const formData  =new FormData(reg_form);
        const res = await fetch("/php/account/registration.php", {
            method: "POST",
            body: formData
        });

        const data = await res.json();
        if(data.success){
            console.log("Login riuscito! User: ", data.user);
        } else{
            console.error("Errore nel login: ", data.message)
        }

    });

});