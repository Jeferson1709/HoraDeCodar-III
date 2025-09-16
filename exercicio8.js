
// 8 - Ler um valor N e imprimir todos os valores inteiros entre 1
// (inclusive) e N (inclusive). Considere que o N será sempre maior que ZERO.

// N  é um valor informado pelo usuário
let numero = parseInt(prompt("Digite um número: "));
let cont =1;
while (cont <= numero) {
    document.writeln  ('<p>' + cont +  '</p>'+'<br>'); 
    cont++;
}