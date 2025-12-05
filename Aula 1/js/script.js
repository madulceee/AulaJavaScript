function alteraTexto(){
    const texto = document.getElementById('texto');
    texto.textContent = "Alterei o texto  uhuhuhuhuhu!";
}
function calcular(){
    const valor1 = document.getElementById('vl1').value;
    const valor2 = document.getElementById('vl2').value;
    
    let soma = parseInt(valor1) + parseInt(valor2);
    alert(soma);
}