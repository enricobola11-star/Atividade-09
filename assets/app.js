let soma = 0;
let numero = Number(prompt("Digite um número (0 para parar):"));

while(numero != 0){
    soma = soma + numero;
    numero = Number(prompt("Digite outro número (0 para parar):"));
}
document.writeln("A soma de todos os número digitados é: " + soma);