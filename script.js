// Mapeia os elementos do DOM para variáveis
const passwordDisplay = document.getElementById("password-display");
const passwordLengthInput = document.getElementById("password-length");
const lengthValueSpan = document.getElementById("length-value");
const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");
const generateBtn = document.getElementById("generate-btn");
const copyBtn = document.getElementById("copy-btn");
const messageBox = document.getElementById("message-box");

// Define os conjuntos de caracteres
const characterSets = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_+-=[]{}|;:,.<>/?",
};

// Atualiza o valor do comprimento da senha na UI
passwordLengthInput.addEventListener("input", () => {
  lengthValueSpan.textContent = passwordLengthInput.value;
});

// Adiciona um ouvinte de evento para o botão de gerar senha
generateBtn.addEventListener("click", () => {
  // Chama a função e armazena a senha retornada
  const password = generatePassword(passwordLengthInput.value);

  // Se a função retornou uma senha (não nula), atualiza a interface
  if (password !== null) {
    passwordDisplay.value = password;
    showMessage("Senha gerada com sucesso!", "bg-green-900", "text-green-400");
    // Adiciona o console.log para exibir a senha gerada
    console.log("Generated password: " + password);
  } else {
    showMessage(
      "Por favor, selecione pelo menos um tipo de caractere.",
      "bg-red-900",
      "text-red-400"
    );
  }
});

// Adiciona um ouvinte de evento para o botão de copiar
copyBtn.addEventListener("click", () => {
  copyPassword();
});

// Função principal para gerar a senha, agora retorna uma string
function generatePassword(length) {
  let characters = "";
  // Constrói o conjunto de caracteres com base nas opções selecionadas
  if (uppercaseCheckbox.checked) characters += characterSets.uppercase;
  if (lowercaseCheckbox.checked) characters += characterSets.lowercase;
  if (numbersCheckbox.checked) characters += characterSets.numbers;
  if (symbolsCheckbox.checked) characters += characterSets.symbols;

  // Se nenhum tipo de caractere for selecionado, retorna null
  if (characters === "") {
    return null;
  }

  let password = "";
  // Gera a senha escolhendo caracteres aleatoriamente
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }
  return password;
}

// Função para copiar a senha para a área de transferência
function copyPassword() {
  const password = passwordDisplay.value;
  if (password === "" || password === "Sua senha aparecerá aqui...") {
    showMessage("Nada para copiar.", "bg-yellow-900", "text-yellow-400");
    return;
  }

  // Usa document.execCommand('copy') por ser mais compatível em alguns ambientes
  passwordDisplay.select();
  passwordDisplay.setSelectionRange(0, 99999); // Para dispositivos móveis
  document.execCommand("copy");
  showMessage("Senha copiada!", "bg-green-900", "text-green-400");
}

// Função para exibir mensagens de feedback temporárias
function showMessage(text, bgColor, textColor) {
  messageBox.textContent = text;
  messageBox.classList.remove(
    "hidden",
    "bg-green-900",
    "bg-red-900",
    "bg-yellow-900",
    "text-green-400",
    "text-red-400",
    "text-yellow-400"
  );
  messageBox.classList.add(bgColor, textColor);
  messageBox.style.display = "block";
  setTimeout(() => {
    messageBox.style.display = "none";
  }, 3000); // Esconde a mensagem após 3 segundos
}

// Gera uma senha inicial quando a página carrega
window.onload = function () {
  const password = generatePassword(passwordLengthInput.value);
  if (password !== null) {
    passwordDisplay.value = password;
    console.log("Generated password: " + password);
  }
};
