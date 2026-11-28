const toggle = document.querySelector(".nav-toggle");
const panel = document.querySelector(".nav-panel");
const desktop = window.matchMedia("(min-width: 880px)");
const form = document.querySelector("#orcamento");
const serviceField = document.querySelector("#servico");
const whatsappNumber = "5512988151238";

const messages = {
  nome: "Diga como podemos te chamar.",
  telefone: "Informe um telefone com DDD.",
  email: "Informe um e-mail válido.",
  veiculo: "Conte qual é o carro.",
  servico: "Escolha um serviço.",
  mensagem: "Descreva o que o carro precisa.",
};

const labels = {
  completa: "Pintura completa",
  polimento: "Polimento",
  cristalizacao: "Cristalização",
  retoques: "Retoques",
  martelinho: "Martelinho de ouro",
};

function syncMenu() {
  const open = panel.classList.contains("is-open") && !desktop.matches;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.querySelector(".sr-only").textContent = open ? "Fechar menu" : "Abrir menu";
  panel.inert = desktop.matches ? false : !open;
  document.body.style.overflow = open ? "hidden" : "";
}

toggle.addEventListener("click", () => {
  panel.classList.toggle("is-open");
  syncMenu();
});

panel.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    panel.classList.remove("is-open");
    syncMenu();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && panel.classList.contains("is-open")) {
    panel.classList.remove("is-open");
    syncMenu();
    toggle.focus();
  }
});

desktop.addEventListener("change", () => {
  if (desktop.matches) {
    panel.classList.remove("is-open");
  }
  syncMenu();
});

document.querySelectorAll("[data-servico]").forEach((link) => {
  link.addEventListener("click", () => {
    serviceField.value = link.dataset.servico;
  });
});

function showError(field, text) {
  const box = field.closest(".field");
  const error = box.querySelector(".error");
  box.classList.toggle("is-invalid", Boolean(text));
  error.hidden = !text;
  error.textContent = text;
  field.setAttribute("aria-invalid", text ? "true" : "false");
  if (text) {
    field.setAttribute("aria-describedby", error.id);
  } else {
    field.removeAttribute("aria-describedby");
  }
}

function validateField(field) {
  const phoneDigits = field.name === "telefone" ? field.value.replace(/\D/g, "") : "";
  if (field.name === "telefone" && field.value && phoneDigits.length < 10) {
    field.setCustomValidity(messages.telefone);
  } else {
    field.setCustomValidity("");
  }
  const text = field.validity.valid ? "" : messages[field.name];
  showError(field, text);
  return field.validity.valid;
}

form.querySelectorAll("input, select, textarea").forEach((field) => {
  field.addEventListener("input", () => validateField(field));
  field.addEventListener("blur", () => {
    if (field.value || field.matches(":user-invalid")) {
      validateField(field);
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...form.querySelectorAll("input, select, textarea")];
  const valid = fields.map(validateField).every(Boolean);
  if (!valid) {
    fields.find((field) => !field.validity.valid)?.focus();
    return;
  }
  const data = Object.fromEntries(new FormData(form));
  const text = [
    "Olá, Manuscar. Quero um orçamento.",
    `Nome: ${data.nome}`,
    `Telefone: ${data.telefone}`,
    `E-mail: ${data.email}`,
    `Veículo: ${data.veiculo}`,
    `Serviço: ${labels[data.servico]}`,
    `Detalhe: ${data.mensagem}`,
  ].join("\n");
  window.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
});

syncMenu();
