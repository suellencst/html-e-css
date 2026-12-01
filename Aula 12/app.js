// alert("Olá estamos aprendendo javascript, seja muito bem-vindo(a)!")
// alert("Feito por Suellen Costa")

console.log("Feito por Suellen Costa")
console.log("Gostou? Entre em contato sullenadassa@gmail.com")

let nome_cliente
let email_cliente
let cidade_cliente
let cep_cliente
let numero_cliente

nome_cliente = "Renato"
email_cliente = "renato.rocha@gmail.com"
cidade_cliente = "Santa Bárbar d'Oeste"
cep_cliente = "13457055"
numero_cliente = "204"


console.log("=====FICHA DE CLIENTE=====")
console.log(" ")
console.log("Nome: "+ nome_cliente)
console.log("Email: "+ email_cliente)
console.log("Cidade: "+ cidade_cliente)
console.log("CEP: "+ cep_cliente)
console.log("Número: " + numero_cliente)
console.log(" ")
console.log("==========================")

let nome_funcionario, idade_funcionario, cidade_funcionario, altura_funcionario, peso_funcionario

nome_funcionario = prompt("Informe o nome do funcionário(a).", "Digite aqui!")
idade_funcionario = prompt("Informe a idade do funcionário(a)", "Digite aqui!")
cidade_funcionario = prompt("Digite a cidade do funcionário(a)", "Digite aqui!")
altura_funcionario = prompt("Digite a altura do funcionário(a)", "Digite aqui!")
peso_funcionario = prompt("Digite o peso do funcionário(a)", "Digite aqui!")


document.write("<h1>Ficha do(a) Funcionário(a)</h1>")
document.write("<strong>Nome: </strong>"+ nome_funcionario)
document.write("<br>")
document.write("<strong>Idade: </strong>"+ idade_funcionario)
document.write("<br>")
document.write("<strong>Cidade: </strong>"+ cidade_funcionario)
document.write("<br>")
document.write("<strong>Altura: </strong>"+ altura_funcionario)
document.write("<br>")
document.write("<strong>Peso: </strong>"+ peso_funcionario)