
function somarImpares(valores){
    let soma = 0
    for(let i = 0; i < 9; i++){
        if(valores[i] % 2 === 1){
            soma += valores[i]
        }
    }
    return soma
}

function principal(){
    let listaNum = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
    let resultado = 0

    resultado = somarImpares(listaNum)

    console.log(`O valor da soma dos números ímpares no array é: ${resultado}`)
}

principal()