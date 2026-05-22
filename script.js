function adicionarTarefa() {
    // 1. Pegar o input e o valor que o usuário digitou
    let input = document.getElementById("novaTarefa");
    let textoTarefa = input.value.trim(); // O .trim() remove espaços vazios extras
    let resultado = document.getElementById("resultado");

    // 2. Validação: Não deixa adicionar a tarefa se o campo estiver vazio!
    if (textoTarefa === "") {
        resultado.innerText = "Por favor, digite uma tarefa para salvá-la ❌."
        document.body.style.backgroundColor = "#ffebee"; 
        resultado.style.color = "#c62828";
        input.focus();
        return; 
    }
     // 3. volta pra cor original
     resultado.innerText = "";
    resultado.style.color = "";
     document.body.style.backgroundColor = ""; 
    // 4. Pegar a nossa lista <ul> do HTML
    let lista = document.getElementById("lista-tarefas");
    // 5. Criar um novo elemento <li> (item da lista) usando o JavaScript
    let novaLi = document.createElement("li");
    // 6. Criar um elemento de texto para a tarefa não embolar com os botões
    let textoDaTarefa = document.createElement("span");
    textoDaTarefa.innerText = textoTarefa; 
    novaLi.appendChild(textoDaTarefa); // Coloca o texto dentro da li
    // 7. CRIAR O BOTÃO DE CONCLUIR ✅
    let botaoConcluir = document.createElement("button");
    botaoConcluir.innerText = "✓";
    botaoConcluir.onclick = function() {
     // Quando clicar, adiciona ou remove o risco no texto
        textoDaTarefa.classList.toggle("concluida");
    };
    novaLi.appendChild(botaoConcluir); // Coloca o botão dentro da li
    // 8. CRIAR O BOTÃO DE EXCLUIR ❌
    let botaoExcluir = document.createElement("button");
    botaoExcluir.innerText = "🗑";
    botaoExcluir.onclick = function() {
        novaLi.remove(); // Remove a li inteira da tela quando clicado!
    };
    novaLi.appendChild(botaoExcluir); // Coloca o botão de excluir dentro da li
   // 9. Jogar a nova <li> para dentro da nossa <ul>
    lista.appendChild(novaLi);
    // 10. Limpar o campo de texto e colocar o cursor lá de novo (foco automático!)
    input.value = "";
    input.focus();    
}
function toggleDarkMode() {
   // lida e desliga o modo noturno
   document.body.classList.toggle("dark-mode");
   // 2. Pega o botão lá no HTML pelo ID dele
    let botao = document.getElementById("btn-noturno");   
    // 3. Verifica se o body ESTÁ com o modo noturno ativado
    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; //  o botão vira Sol
    } else {
        botao.innerText = "🌙"; // o botão vira Lua
    }
}
function limparCampos() {
    let input = document.getElementById("novaTarefa");
    let lista = document.getElementById("lista-tarefas");
    let resultado = document.getElementById("resultado");
    
    input.value = "";
    resultado.innerText = "";
    resultado.style.color = "";
    document.body.style.backgroundColor = "";

    lista.innerHTML = ""
    input.focus();

    
}