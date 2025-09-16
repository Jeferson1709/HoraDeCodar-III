// 6 - Escreva um programa para ler 2 notas de um aluno, calcular e imprimir a média final. Considere que a nota de aprovação é 9,5. Logo após escrever a mensagem "Calcular a média de outro aluno Sim/Não?" e solicitar um resposta. Se a resposta for "S", o programa deve ser executado novamente, caso contrário deve ser encerrado exibindo a quantidade de alunos aprovados.
function mediaDoAluno() {
    let notas = [];
    let soma = 0;  
    let c = 0;

    while (c < 2) {
        let nota = parseInt(prompt("Digite uma nota: "));
        notas.push(nota);
        soma += nota;
        c++;
    }

    let notaFinal = soma / c;

alert(`Suas notas: ${notas.join(', ')}.`);
   alert("Sua média final é: " + notaFinal);
    let opcao = prompt(`Calcular a média de outro aluno Sim(sim)/Não?`)

    if (opcao ==='S' || opcao === "s") {
        mediaDoAluno();
    }
    
}
mediaDoAluno();