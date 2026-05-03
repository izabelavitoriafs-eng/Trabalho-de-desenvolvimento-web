const form = document.getElementById("form");
const nome = document.getElementById("nome");
const email = document.getElementById("email");
const cpf = document.getElementById("cpf");
const telefone = document.getElementById("telefone");
const senha = document.getElementById("senha");
const checkbox = document.getElementById("verSenha");

// --- Funções de Feedback Visual ---

function erro(input, msg) {
    const group = input.parentElement;
    group.className = "input-group error";
    const small = group.querySelector("small");
    if (small) {
        small.innerText = msg;
    }
}

function sucesso(input) {
    const group = input.parentElement;
    group.className = "input-group success";
    const small = group.querySelector("small");
    if (small) {
        small.innerText = "";
    }
}

// --- Funções de Validação ---

function validarNome() {
    const valor = nome.value.trim();
    if (valor.split(" ").length < 2 || valor.length < 3) {
        erro(nome, "Digite o nome completo");
        return false;
    }
    sucesso(nome);
    return true;
}

function validarEmail() {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(email.value)) {
        erro(email, "Email inválido");
        return false;
    }
    sucesso(email);
    return true;
}

function validarSenha() {
    const valor = senha.value;
    const temTamanho = valor.length >= 6;
    const temMaiuscula = /[A-Z]/.test(valor);
    const temEspecial = /[^A-Za-z0-9#$%@]/.test(valor);

    if (!temTamanho || !temMaiuscula || !temEspecial) {
        erro(senha, "Mínimo 6 caracteres, 1 maiúscula e 1 especial");
        document.querySelector(".small1").textContent = "Mínimo 6 caracteres, 1 maiúscula e 1 especial";
        return false;
    } else{
        document.querySelector(".small1").textContent = " ";
    }
    sucesso(senha);
    return true;
}

function validarCpf() {
    const valor = cpf.value.replace(/\D/g, "");
    if (valor.length !== 11) {
        erro(cpf, "CPF inválido");
        return false;
    }
    sucesso(cpf);
    return true;
}

function validarTelefone() {
    const valor = telefone.value.replace(/\D/g, "");
    // Aceita 10 (fixo) ou 11 (celular) dígitos
    if (valor.length < 11 || valor.length > 12) {
        erro(telefone, "Telefone inválido");
        return false;
    }
    sucesso(telefone);
    return true;
}

// --- Eventos de Escuta (Input em tempo real) ---

nome.addEventListener("input", validarNome);
email.addEventListener("input", validarEmail);
senha.addEventListener("input", validarSenha);

// Máscara e Validação de CPF
cpf.addEventListener("input", () => {
    let valor = cpf.value.replace(/\D/g, ""); // Remove tudo que não é número
    
    if (valor.length > 11) valor = valor.slice(0, 11); // Limita a 11 dígitos

    // Aplica a formatação 000.000.000-00
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    cpf.value = valor;
    validarCpf(); // Chama a validação após aplicar a máscara
});

// Máscara e Validação de Telefone
telefone.addEventListener("input", () => {
    let valor = telefone.value.replace(/\D/g, "");
    
    if (valor.length > 11) valor = valor.slice(0, 11);

    // Aplica a formatação (00) 00000-0000
    if (valor.length > 2) {
        valor = `(${valor.substring(0, 2)}) ${valor.substring(2)}`;
    }
    if (valor.length > 9) {
        valor = `${valor.substring(0, 10)}-${valor.substring(10)}`;
    }

    telefone.value = valor;
    validarTelefone();
});

// Mostrar/Esconder Senha
if (checkbox) {
    checkbox.addEventListener("change", function() {
        senha.type = checkbox.checked ? "text" : "password";
    });
}

// --- Submit do Formulário ---

form.addEventListener("submit", function(e) {
    e.preventDefault();

    // Executamos todas as funções separadamente para mostrar todos os erros de uma vez
    const n = validarNome();
    const em = validarEmail();
    const s = validarSenha();
    const c = validarCpf();
    const t = validarTelefone();

    if (n && em && s && c && t) {
        alert("Cadastro validado com sucesso!");
        // form.submit(); // Envia o formulário se tudo estiver ok
    } else {
        alert("Preencha corretamente todas as informações!");
    }
});