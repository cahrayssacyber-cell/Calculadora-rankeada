//Calculadora de partidas Rankeadas

console.log ("Bem- vindo a calculadora de partidas Rankeadas")
const saldo = "O Heroi está no nivel de:"


function calcular(vitorias , derrotas){
 let saldoVitorias = vitorias - derrotas 
 let nivel = ""

 
    if (vitorias <= 10){
        nivel = "Ferro"
    }
        else if (vitorias >= 11 && vitorias <= 20){
            nivel = "Bronze"
        }
            else if (vitorias >= 21 && vitorias <= 50){
            nivel = "Prata"
            }
            else if (vitorias >=51 && vitorias <= 80){
            nivel = "Ouro"
            }
            else if (vitorias >= 81 && vitorias <= 90){
            nivel ="Diamante"
            }
            else if (vitorias >= 91 && vitorias <= 100){
            nivel = "Lendario"
            }
            else { nivel = "Imortal" }

            return `${saldo} ${nivel} e tem o saldo de: ${saldoVitorias}` 

}


let testesDeVitorias = [5, 15, 35, 65, 85, 95, 105];

for (let i = 0; i < testesDeVitorias.length; i++) {
    let vitoriasProntas = testesDeVitorias[i];
    console.log(calcular(vitoriasProntas, 0));
}