// 2 - Escreva um algoritmo para ler 2 valores informados pelo usuário e enquanto o segundo valor informado for igual ou menor que ZERO, deve ser lido um novo valor, mas para a mesma variável. Ou seja, para o segundo valor não pode ser aceito o valor zero nem um valor negativo. 

let valor1 = parseInt(prompt('Digite o primeiro valor'));
let valor2 = parseInt(prompt('Digite o primeiro valor'));
while (valor2 <=0) {
    valor2 = parseInt(prompt('Digite o segundo valor'));
}
//O seu programa deve imprimir o resultado da divisão do primeiro valor lido pelo segundo valor e exibir o resultado ao usuário.

let resultado = valor1 / valor2;
alert(`${valor1} / ${valor2} = ${resultado}`);
