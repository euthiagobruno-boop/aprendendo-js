/*console.log("Testando JavaScript");


const x = 10;
const y = 5;

const soma = x + y;

console.log(soma);


const inputX = prompt("Digite um número: ");
const inputY = prompt("Digite um número: ");

 


function calculadora(){

    return alert(`A soma de ${inputX} + ${inputY} é: ${parseInt(inputX) + parseInt(inputY)}`);

}

    

calculadora(); 
function pegarValor(){
    const campo = document.getElementById("main-input")
    const texto = campo.value;
    console.log(texto);
    alert("voce digitou: " + texto);

} 





 function limparCampo(){
    document.getElementById("main-input").value = "";

 }   





const a = prompt ("Digite um número: ");
const b = prompt ("Digite outro número: ");

function soma(a, b){
    return a + b;
    
}
    */
 
const caixa = document.getElementById("main-input");

caixa.placeholder="agora e isso"

const para = document.getElementById("para");
//aqui da para mudar os elementos do html sem ir para o html 
para.textContent = "mudei de texto em JS"
//usando o innerHTML da para colocar tags html dentro do texto do paragrafo
para.innerHTML ="mudei de texto em JS com <b>innerHTML</b>"
// usando o .textContet para fazer a alteracao do paragrafo sem ter que ir no html 
































