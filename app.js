document.addEventListener("DOMContentLoaded", () => {
const params = new URLSearchParams(window.location.search);

if (params.get("payment") === "success") {
  alert("✅ ¡Gracias por tu apoyo!");
}

if (params.get("payment") === "cancel") {
  alert("❌ Pago cancelado.");
}
  // Service Worker
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js")
      .then(() => console.log("Service Worker registrado"))
      .catch(err => console.error("Error:", err));
  }

  // Chatbot elementos
  const chatbotBtn = document.getElementById("chatbot-btn");
  const chatbot = document.getElementById("chatbot");
  const closeChat = document.getElementById("close-chat");
  const sendBtn = document.getElementById("send-btn");
  const userInput = document.getElementById("user-input");
  const messages = document.getElementById("chatbot-messages");

  // Validación
  if (!chatbotBtn || !chatbot || !closeChat || !sendBtn || !userInput || !messages) {
    console.error("❌ ERROR: No se encontró un elemento del chatbot en el HTML.");
    console.log({ chatbotBtn, chatbot, closeChat, sendBtn, userInput, messages });
    return;
  }

  console.log("✅ Chatbot listo");

  // abrir/cerrar chatbot
  chatbotBtn.addEventListener("click", () => {
    chatbot.classList.toggle("hidden");
  });

  closeChat.addEventListener("click", () => {
    chatbot.classList.add("hidden");
  });

  function botResponse(text) {
    text = text.toLowerCase();

    if (text.includes("hola")) return "Hola 👋 ¿Quieres ver mi experiencia o habilidades?";
    if (text.includes("habilidades")) return "🛠️ Mis habilidades son: HTML, CSS, JavaScript, Flutter, GeneXus, React, Unity.";
    if (text.includes("experiencia")) return "📂 He trabajado en desarrollo web, APIs REST, PWA y apps móviles.";
    if (text.includes("contacto")) return "📧 Puedes escribirme a: leoelpokemo@gmail.com";
    if (text.includes("linkedin")) return "💼 Mi LinkedIn es: https://www.linkedin.com/in/leonardo-bobadilla-233a7230b/";
    if (text.includes("proyectos")) return "🚀 He desarrollado proyectos como sistemas universitarios, apps web y APIs.";
    if (text.includes("gracias")) return "¡De nada! 😄 ¿Algo más que quieras saber?";

    return "No entendí bien 😅 prueba preguntarme por: habilidades, experiencia, proyectos o contacto.";
  }

  function addMessage(text, type) {
    const msg = document.createElement("div");
    msg.classList.add(type === "user" ? "user-msg" : "bot-msg");
    msg.textContent = text;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  function sendMessage() {
    const text = userInput.value.trim();
    if (text === "") return;

    addMessage(text, "user");
    userInput.value = "";

    setTimeout(() => {
      addMessage(botResponse(text), "bot");
    }, 600);
  }

  sendBtn.addEventListener("click", sendMessage);

  userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });
  const donateBtn = document.getElementById("donate-btn");

if (donateBtn) {
  donateBtn.addEventListener("click", async () => {

    const res = await fetch("http://localhost:4242/create-donation", {
      method: "POST"
    });

    const data = await res.json();

    window.location = data.url;

  });
}

});
