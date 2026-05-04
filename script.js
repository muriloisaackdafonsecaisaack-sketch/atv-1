function gerarSenha() {
    const tamanho = document.getElementById("tamanho").value;
    const maiusculas = document.getElementById("maiusculas").checked;
    const minusculas = document.getElementById("minusculas").checked;
    const numeros = document.getElementById("numeros").checked;
    const especiais = document.getElementById("especiais").checked;
 
    let caracteres = "";
 
    if (maiusculas) caracteres += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (minusculas) caracteres += "abcdefghijklmnopqrstuvwxyz";
    if (numeros) caracteres += "0123456789";
    if (especiais) caracteres += "!@#$%^&*()_+[]{}<>?";
 
    if (caracteres.length === 0) {
        alert("Selecione pelo menos uma opção!");
        return;
    }
 
    let senha = "";
    const valoresAleatorios = new Uint32Array(tamanho);
   
    // 🔐 USO DA API CRYPTO
    window.crypto.getRandomValues(valoresAleatorios);
 
    for (let i = 0; i < tamanho; i++) {
        const indice = valoresAleatorios[i] % caracteres.length;
        senha += caracteres[indice];
    }
 
    document.getElementById("senha").value = senha;
}
 