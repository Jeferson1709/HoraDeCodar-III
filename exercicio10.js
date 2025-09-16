// 10 - Escreva um programa em que o usuário informe 10 valores e escreva quantos desses valores lidos estão entre os números 24 e 42 (incluindo os valores 24 e 42) e quantos deles estão fora deste intervalo.
let numero,dentroDoIntervalo =0,foraDoIntervalo=0,valoresDentroDoIntervalo=[],valoresForaDoIntervalo=[];
    for (let i = 1; i <= 10; i++) {
       numero=parseInt(prompt(`Digite o ${i} número`));
       if (numero <=42 && numero>=24) {
        dentroDoIntervalo++;
        valoresDentroDoIntervalo.push(numero);
    }else{
        valoresForaDoIntervalo.push(numero)
        foraDoIntervalo++;
    }
        
    }
alert(`Valores Dentro do Intervalo ${valoresDentroDoIntervalo}\nValores Fora do Intervalo ${valoresForaDoIntervalo}\nA quantidade de números que estão dentro do intervalo de 24 a 48 é: ${dentroDoIntervalo}\nFora do intervalo: ${foraDoIntervalo}.`);