let soma = 0;
let quantidade = 0;
let numero;

do {
    numero = Number(prompt("Digite um número (0 para sair):"));

    if (numero != 0) {
        soma = soma + numero;
        quantidade = quantidade + 1;
    }
} while (numero !=0);

let media = soma / quantidade;

alert(`Quantidade de números: ${quantidade}\nSoma total: ${soma}\nMédia: ${media}`);