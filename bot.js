/**
 * STG-Assistant - Agente IA Profesional (v1.1)
 * 
 * Características:
 * - Persistencia de chat via localStorage.
 * - Proactividad (Nudge Interaction).
 * - Auto-inyección y gestión de dependencias.
 */

(function() {
    if (window.STG_Assistant_Initialized) return;
    window.STG_Assistant_Initialized = true;

    const CONFIG = {
        name: "STG-Assistant",
        avatar: "bi-robot",
        status: "En línea • Agente IA",
        welcomeMessage: "¡Hola! Soy el asistente inteligente de **PCSupport-STG**. Veo que estás explorando nuestra tecnología. ¿Te gustaría saber cómo los agentes IA pueden potenciar tu negocio?",
        suggestions: ["Precios de soporte", "Agentes IA", "¿Cómo trabajan?"],
        botResponseDelay: 1500,
        nudgeDelay: 8000, // 8 segundos para el saludo proactivo
        storageKey: "stg_chat_history"
    };

    function loadDependencies() {
        if (!document.querySelector('link[href*="bootstrap-icons"]')) {
            const biLink = document.createElement('link');
            biLink.rel = 'stylesheet';
            biLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css';
            document.head.appendChild(biLink);
        }
        if (!document.querySelector('link[href*="bot.css"]')) {
            const styleLink = document.createElement('link');
            styleLink.rel = 'stylesheet';
            styleLink.href = 'bot.css'; // Ajustado para el demo (root path)
            document.head.appendChild(styleLink);
        }
    }

    function injectChatHTML() {
        const widgetHTML = `
            <div class="chat-widget" id="stgBotWidget">
                <button class="chat-toggle" aria-label="Abrir Chat IA" id="stgBotToggle">
                    <i class="bi ${CONFIG.avatar}"></i>
                    <span class="notification-dot" id="stgBotDot"></span>
                </button>
                <div class="chat-window" id="stgBotWindow">
                    <div class="chat-header">
                        <div class="chat-avatar"><i class="bi ${CONFIG.avatar}"></i></div>
                        <div class="chat-header-info">
                            <h4>${CONFIG.name}</h4>
                            <p>${CONFIG.status}</p>
                        </div>
                        <button class="chat-close" id="stgBotClose"><i class="bi bi-x-lg"></i></button>
                    </div>
                    <div class="chat-messages" id="stgChatMessages"></div>
                    <div class="chat-input-container">
                        <input type="text" class="chat-input" placeholder="Escribe tu mensaje..." id="stgChatInput">
                        <button class="chat-send" id="stgSendBtn"><i class="bi bi-send"></i></button>
                    </div>
                </div>
            </div>
        `;
        const container = document.createElement('div');
        container.innerHTML = widgetHTML;
        document.body.appendChild(container);
    }

    function initChatLogic() {
        const chatToggle = document.getElementById('stgBotToggle');
        const chatWindow = document.getElementById('stgBotWindow');
        const chatClose = document.getElementById('stgBotClose');
        const chatMessages = document.getElementById('stgChatMessages');
        const chatInput = document.getElementById('stgChatInput');
        const sendBtn = document.getElementById('stgSendBtn');
        const notificationDot = document.getElementById('stgBotDot');

        let isChatOpen = false;
        let chatHistory = JSON.parse(localStorage.getItem(CONFIG.storageKey)) || [];

        function toggleChat() {
            isChatOpen = !isChatOpen;
            chatWindow.classList.toggle('open');
            chatToggle.classList.toggle('open');
            if (notificationDot) notificationDot.style.display = 'none';
            if (isChatOpen) chatInput.focus();
        }

        chatToggle.addEventListener('click', toggleChat);
        chatClose.addEventListener('click', toggleChat);

        function saveMessage(text, sender) {
            chatHistory.push({ text, sender, time: new Date().getTime() });
            try {
                localStorage.setItem(CONFIG.storageKey, JSON.stringify(chatHistory));
                console.log("STG-Bot: Historial guardado correctamente.");
            } catch (e) {
                console.error("STG-Bot: Error guardando en localStorage", e);
            }
        }

        function addMessage(text, sender = 'user', save = true) {
            if (!chatMessages) return;
            
            const msgDiv = document.createElement('div');
            msgDiv.className = `chat-message ${sender}`;
            msgDiv.innerHTML = text;

            // Re-añadir sugerencias si es el mensaje de bienvenida
            if (sender === 'bot' && text.includes("¿Te gustaría saber cómo los agentes IA")) {
                const suggDiv = document.createElement('div');
                suggDiv.className = 'chat-suggestions';
                CONFIG.suggestions.forEach(s => {
                    const span = document.createElement('span');
                    span.className = 'chat-suggestion';
                    span.textContent = s;
                    span.onclick = () => handleSuggestion(s);
                    suggDiv.appendChild(span);
                });
                msgDiv.appendChild(suggDiv);
            }

            chatMessages.appendChild(msgDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            if (save) saveMessage(text, sender);
        }

        function loadHistory() {
            const stored = localStorage.getItem(CONFIG.storageKey);
            if (stored) {
                chatHistory = JSON.parse(stored);
                if (chatHistory.length > 0) {
                    console.log("STG-Bot: Cargando " + chatHistory.length + " mensajes.");
                    chatMessages.innerHTML = ''; // Limpiar antes de cargar
                    chatHistory.forEach(msg => addMessage(msg.text, msg.sender, false));
                    if (notificationDot) notificationDot.style.display = 'none';
                    return;
                }
            }
            
            // Si no hay historial, esperamos el nudge proactivo
            setTimeout(() => {
                if (chatHistory.length === 0) {
                    addMessage(CONFIG.welcomeMessage, 'bot');
                    if (!isChatOpen && notificationDot) notificationDot.style.display = 'block';
                }
            }, CONFIG.nudgeDelay);
        }

        // --- CONFIGURACIÓN DE CONEXIÓN IA ---
        const API_CONFIG = {
            workerUrl: "https://stg-brain-v2.gismodes57.workers.dev", 
            systemPrompt: "Eres STG-Assistant, el agente IA de PCSupport-STG. Eres experto en soporte técnico, servidores Proxmox/Docker, desarrollo web y soluciones biónicas con IA. Responde de forma profesional y técnica."
        };

        async function getAIResponse(message) {
            if (!API_CONFIG.workerUrl) return null; // Modo local si no hay URL

            try {
                const response = await fetch(API_CONFIG.workerUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ 
                        message: message,
                        history: chatHistory.slice(-5) // Enviamos los últimos 5 mensajes para contexto
                    })
                });
                const data = await response.json();
                return data.reply;
            } catch (e) {
                console.error("STG-Bot: Error de conexión con el cerebro IA", e);
                return null;
            }
        }

        async function handleSend() {
            const text = chatInput.value.trim();
            if (!text) return;

            addMessage(text, 'user');
            chatInput.value = '';

            // Mostrar indicador de escritura
            const typing = document.createElement('div');
            typing.className = 'typing-indicator';
            typing.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
            chatMessages.appendChild(typing);
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Intentar respuesta de IA Real
            const aiReply = await getAIResponse(text);
            
            typing.remove();

            if (aiReply) {
                botResponse(aiReply, true); // true = ya es una respuesta procesada
            } else {
                // Lógica de respaldo (Local) si la IA falla o no hay URL
                const lowText = text.toLowerCase();
                let fallbackMsg = "Recibí tu mensaje. Un especialista de **PCSupport-STG** te contactará pronto. ¿Deseas agendar una llamada rápida?";
                
                if (lowText.includes('precio')) fallbackMsg = "Nuestros servicios de soporte comienzan desde los **$25.000**. ¿Te gustaría ver un desglose completo de precios?";
                else if (lowText.includes('ia')) fallbackMsg = "Desarrollamos agentes IA personalizados que pueden integrarse en web o WhatsApp. ¡Aumentan la eficiencia en un 80%!";
                
                botResponse(fallbackMsg, true);
            }
        }

        function botResponse(text, isReady = false) {
            if (isReady) {
                addMessage(text, 'bot');
            } else {
                // Este bloque es para llamadas directas que aún necesitan delay
                const typing = document.createElement('div');
                typing.className = 'typing-indicator';
                typing.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
                chatMessages.appendChild(typing);
                chatMessages.scrollTop = chatMessages.scrollHeight;

                setTimeout(() => {
                    typing.remove();
                    addMessage(text, 'bot');
                }, CONFIG.botResponseDelay);
            }
        }

        function handleSuggestion(text) {
            addMessage(text, 'user');
            if (text.includes('Precios')) {
                botResponse('El soporte preventivo tiene un valor fijo. Reparaciones avanzadas requieren diagnóstico previo en nuestro laboratorio.');
            } else if (text.includes('Agentes')) {
                botResponse('Nuestros cerebros digitales operan con modelos avanzados para entender el contexto de tu negocio.');
            } else {
                botResponse('Trabajamos bajo metodología ágil: Diagnóstico rápido -> Propuesta -> Solución con garantía.');
            }
        }

        sendBtn.addEventListener('click', handleSend);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });

        loadHistory();
    }

    function bootstrap() {
        loadDependencies();
        injectChatHTML();
        initChatLogic();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootstrap);
    } else {
        bootstrap();
    }
})();
