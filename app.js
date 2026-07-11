// const funcionarios = [
//         {nome: "ana", cargo: "gerente"},
//         {nome: "carlos", cargo: "analista"}, 
//         {nome: "mariana", cargo: "assistente"}, 
// ];
// let existe

// for (let index = 0; index < funcionarios.length; index++) {
//     if (funcionarios[index].cargo === "analista") {
//         existe = "existe analista"
//     }
// }

// if (existe === "existe analista") {
//     console.log(existe);
    
// } else {
//     console.log("não existe analista");
    
// }



// funções

// function saudacao() {
//     console.log("bem vindo");
    
    
// }

// saudacao()

// function saudacao() {
//     console.log(`bem vindo, ${nome}`);
    
    
// }

// saudacao("flavio parmalat")
// saudacao("gabizinha do pakua")




// function somar(valor1,valor2) {
//     let soma= valor1 + valor2
//     console.log(soma);
    
    
// }
// somar(20,90)
// somar(100,120)


// const pessoas = [
//     {nome: `carlos`, idade: 20},
//     {nome: `ana`, idade: 17},
//     {nome: `bruna`, idade: 22},
//     {nome: `lucas`, idade: 16}
// ];

// function filtrarmaioridade(pessoas) {
//     for (let index = 0; index < pessoas.length; index++) {
//         if(pessoas[index].idade >=18) {
//             console.log(pessoas[index].nome);
            
//         }
//     }
    
// }
// filtrarmaioridade(pessoas)

// const listaDeCompras = [
//   { nome: 'Arroz', valor: 5.99 },
//   { nome: 'Feijão', valor: 4.50 },
//   { nome: 'Macarrão', valor: 3.25 },
//   { nome: 'Carne', valor: 20.00 },
//   { nome: 'Frango', valor: 15.75 },
//   { nome: 'Leite', valor: 3.80 },
//   { nome: 'Ovos', valor: 7.20 },
//   { nome: 'Queijo', valor: 12.50 },
//   { nome: 'Tomate', valor: 6.40 },
//   { nome: 'Cebola', valor: 2.30 },
//   { nome: 'Alface', valor: 4.10 },
//   { nome: 'Batata', valor: 3.60 },
//   { nome: 'Cenoura', valor: 2.80 },
//   { nome: 'Maçã', valor: 5.20 },
//   { nome: 'Banana', valor: 4.00 },
//   { nome: 'Pão', valor: 3.00 },
//   { nome: 'Açúcar', valor: 2.50 },
//   { nome: 'Óleo', valor: 6.30 },
//   { nome: 'Sal', valor: 1.50 },
//   { nome: 'Café', valor: 7.80 }
// ];
// function totalcompra(listaDeCompras) {
//     let soma = 0
//     for (let index = 0; index < listaDeCompras.length; index++) {
//         // soma += ListaDeCompras[index].valor
//         soma = listaDeCompras[index].valor + soma
    
        
//     }
//     console.log(soma);
    
// }
// totalcompra(listaDeCompras)


function contaBancaria(saldoInicial,acao,valor) {
   if (valor > saldoInicial && acao === "sacar") {
     console.log("não pode sacar valores maiores que seu saldo inicial");
    return
   }
    if (acao === "depositar") {
        let valorFinal = saldoInicial + valor
        console.log(valorFinal);
        
        
    } else if(acao === "sacar") {
        let valorFinal = saldoInicial - valor
        console.log(valorFinal);
        
    }
} 
contaBancaria(1000, "depositar",1000)