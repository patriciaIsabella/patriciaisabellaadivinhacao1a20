var numero= 1;
var tentativas=0;

function refresh(){
    numero = Math.floor(Math.random() * 20) + 1;
   console.log(numero); 

}

function verificar(){
    var chute = parseInt(document.getElementById('chute').value);
    if(chute>=1 && chute<=20){
        tentativas++;
        if(chute===numero){
            alert("Parabens, voce acertou o numero "+numero+" em "+tentativas+" tentativas");
            refresh();
            tentativas=0;
        }else if(chute>numero){
            alert("O numero é menor que "+chute);
        }else{
            alert("O numero é maior que "+chute);
        }
    } else {
        alert("Por favor, digite um numero entre 1 e 20.");
    }
}
refresh();