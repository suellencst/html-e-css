/*
1. getElementById("id").value
   Busca o elemento pelo id e lê o que está nele. Serve para campos
   de texto, e-mail, senha, data, telefone, select e textarea.
   O .value sempre devolve texto (string).

2. Turno (radio)
   Rádios compartilham o mesmo "name", então não dá para usar
   getElementById. O querySelector com ":checked" pega só o rádio
   marcado. Se nenhum estiver marcado, ele devolve null, e por isso
   o código usa o operador ternário (condição ? valor1 : valor2):
   - se existe marcado, usa o .value dele;
   - se não existe, usa "Não informado".
   Sem esse teste, acessar .value em null daria erro.

3. Interesses (checkbox)
   Aqui pode haver vários marcados, então usamos querySelectorAll,
   que devolve uma lista (NodeList) com todos os checkboxes marcados.
   O Array.from converte essa lista em array e o .map extrai o
   .value de cada checkbox, resultando em algo como
   ["Tecnologia", "Design"].

4. Array dentro do alert
   Se você concatenar o array direto com "+", o JS junta os itens
   separados por vírgula sem espaço ("Tecnologia,Design"). Usar
   .join(", ") deixa o texto mais legível. Se nada for marcado, o
   array fica vazio, então o código mostra "Não informado".

5. As linhas antigas com getElementsByName(...).value foram removidas.
   Elas não funcionam: getElementsByName devolve uma lista, e uma
   lista não tem .value.

6. Segurança
   Mostrar a senha no alert serve só para teste. Em um projeto real,
   a senha nunca deve ser exibida nem guardada em texto puro.

7. Os ids (nome, cidade, email, senha, data, telefone, estado, obs)
   precisam existir no HTML, escritos exatamente assim. Se algum
   faltar, aparece o erro "Cannot read properties of null".
*/

function cadastrar(){
    let nome = document.getElementById("nome").value
    let cidade = document.getElementById("cidade").value
    let email = document.getElementById("email").value
    let senha = document.getElementById("senha").value
    let data = document.getElementById("data").value
    let telefone = document.getElementById("telefone").value
    let estado = document.getElementById("estado").value
    let obs = document.getElementById("obs").value
    //let turno = document.getElementsByName("turno").value
    //let interesses = document.getElementsByName("interesses").value

    let turnoSelecionado = document.querySelector('input[name="turno"]:checked')
    let turno = turnoSelecionado ? turnoSelecionado.value: "Não informado"

    let interesses = Array.from(document.querySelectorAll('input[name="interesses"]:checked')).map(checkbox => checkbox.value)


    alert("Itens Cadastrados: " + nome + ", " + cidade + ", " + email + ", " + senha + ", " + data + ", " + telefone + ", " + estado + ", " + ", " + obs)
}