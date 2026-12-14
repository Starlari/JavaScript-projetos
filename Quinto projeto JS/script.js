//let username;

//username = window.prompt("Qual seu usuário?");
//console.log(username);

// OU

//let username = window.prompt("Qual seu usuário?");
//console.log(username);

let username;

document.getElementById("botaoEnviar").onclick = function() {
    username = document.getElementById("myText").value;
    document.getElementById("h1").textContent = `Oie, ${username}`
}