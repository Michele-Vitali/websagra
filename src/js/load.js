import "/src/css/style.css";

window.addEventListener("load", async () => {
    console.log("Pagina pronta! Inizializzo...");
    await init();
    console.log("Finito inizializzazione!");
});

const toLoad = {
    "navbar-container": "navbar.html",
    "footer-container": "footer.html",
}

const partials = import.meta.glob('/src/partials/*.html', {as: 'raw'});

async function init() {
    var loadedCounter = 0;
    for(const [id, file] of Object.entries(toLoad)){
        const loaded = await loadPartial(id, file);
        if(!loaded){
            console.error("Errore nel caricare " + file);
            loadedCounter--;
        }
    }
    lucide.createIcons();
    if (loadedCounter >= 0) {
        const menuBtn = document.querySelector('[data-lucide="menu"]');
        const closeBtn = document.getElementById("closebtn");
        const navbar = document.getElementById("navbar");

        menuBtn.addEventListener("click", () => {
            navbar.style.height = "100vh";
        });

        closeBtn.addEventListener("click", () => {
            navbar.style.height = "0";
        });
    } else{
        console.error("Errore nel caricare i partials...", err)
    }
}

async function loadPartial(id, file) {
    var ret = true;
    try {
        const html = await partials[`/src/partials/${file}`]();
        document.getElementById(id).innerHTML = html;
    } catch (err) {
        console.error("Errore nel caricare questo partial: " + file, err);
        ret = false;
    }

    return ret;
}