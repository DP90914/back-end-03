function soma(){
    let val1 = parseFloat(document.getElementById("n1").value)
    let val2 = parseFloat(document.getElementById("n2").value)

    let total = val1 + val2

    document.getElementById("resulado-1").innerHTML = total.toFixed(3)
}

function subtracao(){
    let val1 = parseFloat(document.getElementById("n1").value)
    let val2 = parseFloat(document.getElementById("n2").value)

    let total = val1 - val2

    document.getElementById("resulado-1").innerHTML = total.toFixed(3)
}

function divisao(){
    let val1 = parseFloat(document.getElementById("n1").value)
    let val2 = parseFloat(document.getElementById("n2").value)

    let total = val1 / val2

    document.getElementById("resulado-1").innerHTML = total.toFixed(3)
}
function multiplicacao(){
    let val1 = parseFloat(document.getElementById("n1").value)
    let val2 = parseFloat(document.getElementById("n2").value)

    let total = val1 * val2

    document.getElementById("resulado-1").innerHTML = total.toFixed(3)
}
function calcularDescontos(){
    let quantProduto = parseFloat(document.getElementById("quantidadeProduto").value)
    let precoUnit = parseFloat(document.getElementById("precoUnit").value)

    let total = quantProduto * precoUnit
    document.getElementById("total-h3").innerHTML = total.toFixed(3)

    if(quantProduto <= 5){
        let desconto = 2/100
        document.getElementById("desconto-h3").innerHTML = desconto
    }else if(quantProduto > 5 || quantProduto <= 10){
        let desconto = 3
    }else if(quantProduto > 10 ){
        let desconto = 5
    }
}
