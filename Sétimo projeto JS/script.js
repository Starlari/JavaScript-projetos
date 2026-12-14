const PI = 3.14159;
let radius;
let circumference;


document.getElementById("botaoEnviar").onclick = function() {
    radius = document.getElementById("inputText").value;
    radius = Number(radius);
    circumference = 2 * PI * radius;
    document.getElementById("h3").textContent = circumference + "cm";
}

/* Obs: deixar o nome das constantes em maiúsculo são mais convenientes em numbers e booleans, em string não se é muito utilizado */