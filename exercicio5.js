 // 5 - Faça um algoritmo que calcule e escreva a média aritmética dos dois números inteiros informados pelo usuário e todos os números inteiros entre eles. Considere que o primeiro sempre será menor que o segundo.

let soma, media,v1,v2;

do {
    if (v1 < v2) {
        alert('O valor 1 tem que ser maior!')
    }   
        v1 = parseInt(prompt('Digite o valor 1'));
        v2 = parseInt(prompt('Digite o valor 2'));

}
while (v1 < v2);
soma = v1 + v2;
media = soma / 2;
alert(`média é: ${media}.`);