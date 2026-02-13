function calcularExercicio1(){
    let salario = Number(document.getElementById('salario').value);
    let resultado = document.getElementById('resultado1');
    let bonus = 0;

    if(salario > 2000){
        bonus = salario * (10 / 100);
    }

    let salarioFinal = salario + bonus;

    resultado.innerHTML =
    `Bônus: R$ ${bonus.toFixed(2)} <br>Salário Final: R$ ${salarioFinal.toFixed(2)}`;
}


function calcularExercicio2(){
    let valor = Number(document.getElementById('valor').value);
    let resultado = document.getElementById('resultado2');
    let frete = 20;

    if(valor >= 150){
        frete = 0;
    }

    let total = valor + frete;

    resultado.innerHTML =
    `Frete: R$ ${frete.toFixed(2)} <br>Total: R$ ${total.toFixed(2)}`;
}

function calcularExercicio3(){
    let valor = Number(document.getElementById('valor').value);
    let resultado = document.getElementById('resultado3');
    let desconto = 0;

    if(valor > 200){
        desconto = valor * (5 / 100);
    }

    let total = valor - desconto;

    resultado.innerHTML =
    `Desconto: R$ ${desconto.toFixed(2)} <br>Total a pagar: R$ ${total.toFixed(2)}`;
}


function calcularExercicio4(){
    let conta = Number(document.getElementById('valor').value);
    let resultado = document.getElementById('resultado4');
    let taxa = 0;

    if(conta > 100){
        taxa = conta * (10 / 100);
    }

    let total = conta + taxa;

    resultado.innerHTML =
    `Taxa: R$ ${taxa.toFixed(2)} <br>Total: R$ ${total.toFixed(2)}`;
}


function calcularExercicio5(){
    let mensalidade = Number(document.getElementById('mensalidade').value);
    let dias = Number(document.getElementById('dias').value);
    let resultado = document.getElementById('resultado5');
    let multa = 0;

    if(dias > 0){
        multa = mensalidade * (2 / 100);
    }

    let total = mensalidade + multa;

    resultado.innerHTML =
    `Multa: R$ ${multa.toFixed(2)} <br>Total a pagar: R$ ${total.toFixed(2)}`;
}


function calcularExercicio6(){
    let valor = Number(document.getElementById('valor').value);
    let resultado = document.getElementById('resultado6');
    let valorCashback = 0;

    if(valor > 300){
        valorCashback = valor * (5 / 100);
    }

    resultado.innerHTML =
    `Cashback: R$ ${valorCashback.toFixed(2)} <br>Valor da compra: R$ ${valor.toFixed(2)}`;
}
