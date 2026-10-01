function verificar() {
    let alt = document.getElementById("alt");
    let peso = document.getElementById("peso");
    let res = document.getElementById("res");

    let altu = Number(alt.value);
    let peso1 = Number(peso.value);

    if (alt.value === "" || peso.value === "" || altu <= 0 || peso1 <= 0) {
        alert("[ERRO] PREENCHA TODOS OS CAMPOS CORRETAMENTE");
        return;
    }

    let imc = peso1 / (altu * altu);

    let classificacao;
    let cor;

    if (imc <= 18.5) {
        classificacao = "Abaixo do peso normal";
        cor = "orange";
    } else if (imc <= 24.9) {
        classificacao = "Peso normal";
        cor = "green";
    } else if (imc <= 29.9) {
        classificacao = "Excesso de peso";
        cor = "red";
    } else if (imc <= 34.9) {
        classificacao = "Obesidade classe 1";
        cor = "peru";
    } else if (imc <= 39.9) {
        classificacao = "Obesidade classe 2";
        cor = "darkorange";
    } else {
        classificacao = "Obesidade classe 3";
        cor = "darkred";
    }

    res.innerHTML = `
        <p>O seu IMC é <strong>${imc.toFixed(2)}</strong> e sua classificação é:</p>
        <p><strong style="color:${cor};">${classificacao}</strong></p>
    `;
}

document.addEventListener("keydown", function(event) {
  if(event.key === "Enter") {
    verificar();
  }
})