// 7 - Escreva um algoritmo para ler as notas de avaliações de um aluno, calcule e imprima a média (simples) desse aluno. Só devem ser aceitos valores válidos durante a leitura (0 a 10) para cada nota. São 6 notas ao total.
// Caso o valor informado para qualquer uma das notas esteja fora do limite estabelecido, deve ser solicitado um novo valor ao usuário.


let notas= [], nota, media, cont=0,soma=0;
function avaliarAluno() {  
    do{
        nota= parseInt(prompt("Digite a nota "+ (cont+1) +" "));
        if (nota >= 0 && nota <=10) {
            notas.push(nota);
            soma+= nota;
        }else{
            alert('Digite uma nota válida, entre 0 a 10!!');
            continue;   
        }
        cont++;
    }while (cont<6);
    return media = soma / cont;
}

avaliarAluno();

alert("A média é : "+ media);