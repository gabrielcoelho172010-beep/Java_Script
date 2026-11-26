//Função para validar as caixas de texto
function validar(){
    let txt_nome = document.querySelector("#txt_nome");
    let txt_email = document.querySelector("#txt_email");
    let txt_email_confirma = document.querySelector("#txt_email_confirma");
    let txt_celular = document.querySelector("#txt_celular");
    let txt_celular_confirma = document.querySelector("#txt_celular_confirma");
    //Receber a variável da caixa de senha da página HTML
    let txt_senha = document.getElementById("txt_senha");
    //Receber a variável da caixa de repetir e confirmar senha da página HTML
    let txt_confirma = document.querySelector("#txt_confirma");
    //Receber a variável da mensagem página HTML
    let mensagem = document.querySelector("#p_mensagem");
    //Cria uma nova tag <ul>
    let lista_tag = document.createElement("ul");

    //Apagando mensagens anteriores
    mensagem.innerHTML = "";
    //Adicionando a lista na mensagem
    mensagem.appendChild(lista_tag);

    /*
    //Comparar se o valor das duas caixas de texto estão idênticas
    if(txt_senha.value == txt_confirma.value){
        //Caso VERDADEIRO
        //Exibir a mensagem "As senhas estão iguais"
        mensagem.innerHTML = "As senhas estão iguais";
        //A mensagem deve estar com classe correto
        mensagem.classList.add("correto");
        mensagem.classList.remove("erro");
    }else{
        //Caso FALSO
        //Exibir a mensagem "As senhas não estão iguais"
        mensagem.innerHTML = "As senhas não estão iguais";
        //A mensagem mensagem deve estar com a classe erro
        mensagem.classList.add("erro");
        mensagem.classList.remove("correto");

        //Selecionar a caixa de repetir e confirmar para o usuário digitar
        txt_confirma.focus();
    }
*/

    //Exibir cada mensagem de validação de acordo com cada comparação:
    //Se o campo estiver sem texto, Exibir mensagem "[CAMPO] está vazio"
    //Se o campo estiver diferente da repetição, Exibir mensagem "[CAMPO]s são diferentes"
    //Se o campo estiver igual a comparação, Exibir mensagem "[CAMPO]s estão iguais"
    validar_campo(lista_tag, "E-mail", "E-mails", txt_email, txt_email_confirma);
    validar_campo(lista_tag, "Celular", "Celulares", txt_celular, txt_celular_confirma);
    validar_campo(lista_tag, "Senha", "Senhas", txt_senha, txt_confirma);

    //Interromper o envio do formulário (mantém as mensagens na tela)
    return false;
}

//Compara um campo com a sua repetição e adiciona o resultado na lista de mensagens
function validar_campo(lista_tag, campo, campo_plural, caixa, caixa_confirma){
    let item = document.createElement("li");

    if(caixa.value.trim() === ""){
        //Campo sem texto
        item.textContent = campo + " está vazio";
        item.classList.add("erro");
    }else if(caixa.value !== caixa_confirma.value){
        //Campo diferente da repetição
        item.textContent = campo_plural + " são diferentes";
        item.classList.add("erro");
    }else{
        //Campo igual à repetição
        item.textContent = campo_plural + " estão iguais";
        item.classList.add("correto");
    }

    lista_tag.appendChild(item);
}

function limpar(){
    //A variável precisa ser recebida aqui, pois "mensagem" só existia dentro de validar()
    let mensagem = document.querySelector("#p_mensagem");
    mensagem.innerHTML = "";
}

function adicionar_apelido(){
    let txt_apelido = document.querySelector("#txt_apelido").value;
    let lst_apelido = document.querySelector("#lst_apelido");

    let novo_apelido = document.createElement("option");
    novo_apelido.textContent = txt_apelido;
    lst_apelido.appendChild(novo_apelido);

    let p_lista_apelido = document.querySelector("#p_lista_apelido");
    //Alterna entre display = "none" (invisível) para display = "block" (visível)
    p_lista_apelido.style.display = "block";

    //no final, limpar a caixa de texto de apelido
    let caixa_apelido = document.querySelector("#txt_apelido");
    caixa_apelido.value = "";
    caixa_apelido.focus();
}

async function gravar_apelido(){
    let apelido = document.querySelector('#lst_apelido option:checked').innerText;

    await cookieStore.set("apelido_favorito", apelido);

    //Gravar todos campos do formulário no cookie
    //(um cookie por campo, nomeado como "form_" + id do campo)
    let campos = document.querySelectorAll(
        "input[type=text], input[type=email], input[type=tel], input[type=password]");
    for(let campo of campos){
        //encodeURIComponent evita caracteres que não são aceitos em cookies
        await cookieStore.set("form_" + campo.id, encodeURIComponent(campo.value));
    }

    //Gravar lista de apelidos no cookie
    //(a lista vira um texto JSON dentro de um único cookie)
    let apelidos = [];
    for(let opcao of document.querySelectorAll("#lst_apelido option")){
        apelidos.push(opcao.textContent);
    }
    await cookieStore.set("lista_apelidos", encodeURIComponent(JSON.stringify(apelidos)));
}

async function carregar_apelido(){
    let apelido = (await cookieStore.get("apelido_favorito")).value;

    let p_lista_apelido = document.querySelector("#p_lista_apelido");
    p_lista_apelido.style.display = "block";

    let lst_apelido = document.querySelector("#lst_apelido");

    let novo_apelido = document.createElement("option");
    novo_apelido.textContent = apelido;
    lst_apelido.appendChild(novo_apelido);

    //Carregar lista de apelido
    let cookie_lista = await cookieStore.get("lista_apelidos");
    if(cookie_lista){
        let apelidos = JSON.parse(decodeURIComponent(cookie_lista.value));
        for(let nome of apelidos){
            //Não repetir os apelidos que já estão na lista (ex.: o favorito acima)
            let existe = false;
            for(let opcao of lst_apelido.options){
                if(opcao.textContent === nome){
                    existe = true;
                }
            }
            if(!existe){
                let opcao_nova = document.createElement("option");
                opcao_nova.textContent = nome;
                lst_apelido.appendChild(opcao_nova);
            }
        }
    }
}
