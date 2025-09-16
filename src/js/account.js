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

        if (!shown && e.target.value.length > 0) {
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
        if (data.success) {
            console.log("Login riuscito! User: ", data.user);
            showAlert(data.message, "success")
        } else {
            console.error("Errore nel login: ", data.message);
            showAlert(data.message);
        }
    });

    const reg_form = document.getElementById("registration-form");
    reg_form.addEventListener("submit", async (e) => {

        e.preventDefault();
        const formData = new FormData(reg_form);
        const res = await fetch("/php/account/register.php", {
            method: "POST",
            body: formData
        });

        const data = await res.json();
        if (data.success) {
            console.log("Regitrazione riuscita! User: ", data.user);
            showAlert(data.message, "success");
        } else {
            console.error("Errore nella registrazione: ", data.message)
            showAlert(data.message, "error");
        }

    });

    function showAlert(message, type = "error", duration = 6000) {
        const container = document.getElementById("alert-container");
        container.innerHTML = "";

        const alertBox = document.createElement("div");
        alertBox.className = `
        relative overflow-hidden rounded-lg shadow-lg border
        ${type === "error"
                ? "bg-red-100 border-red-400 text-red-700"
                : "bg-green-100 border-green-400 text-green-700"}
        px-4 py-3
    `;
        alertBox.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button class="font-bold text-lg leading-none hover:cursor-pointer">&times;</button>
        </div>
        <div class="absolute bottom-0 left-0 h-1 bg-current progress-bar"></div>
    `;

        container.appendChild(alertBox);

        const bar = alertBox.querySelector(".progress-bar");
        bar.style.width = "100%";
        bar.style.transition = `width ${duration}ms linear`;
        requestAnimationFrame(() => {
            bar.style.width = "0%";
        });

        alertBox.querySelector("button").addEventListener("click", () => {
            alertBox.remove();
        });

        setTimeout(() => {
            alertBox.remove();
        }, duration);
    }


});