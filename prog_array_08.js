
function somaPares(valores){
    let soma = 0
    for(let i = 0; i < 6; i++){
        if(valores[i] % 2 === 0){
            soma += valores[i]
        }
    }
    return soma
}

function principal(){
    let listaNum = [11, 12, 13, 14, 15, 16, 17]
    let resultado = 0

    resultado = somaPares(listaNum)

    console.log(`A soma dos valores pares do array é: ${resultado}`)
}

principal()