/**
 * STG-Assistant - Agente IA Modular y Reutilizable
 * 
 * Este script inicializa el asistente virtual, inyecta el HTML necesario 
 * y gestiona toda la interactividad. Diseñado para ser "plug-and-play".
 */

(function() {
    // Evitar doble inicialización
    if (window.STG_Assistant_Initialized) return;
    window.STG_Assistant_Initialized = true;

    // --- CONFIGURACIÓN Y DEPENDENCIAS ---
    const CONFIG = {
        name: "STG-Assistant",
        avatar: "bi-robot",
        status: "En línea • Agente IA",
        welcomeMessage: "¡Hola! Soy el asistente inteligente de STG. ¿En qué puedo ayudarte hoy?",
        suggestions: ["Precios de soporte", "Agentes IA", "¿Cómo trabajan?"],
        botResponseDelay: 1500
    };

    /**
     * Carga las dependencias externas (Fuentes e Iconos)
     */
    function loadDependencies() {
        // Carga de Bootstrap Icons si no existe
        if (!document.querySelector('link[href*="bootstrap-icons"]')) {
            const biLink = document.createElement('link');
            biLink.rel = 'stylesheet';
            biLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css';
            document.head.appendChild(biLink);
        }

        // Carga de bot.css si no está presente (asumiendo que está en la misma carpeta)
        if (!document.querySelector('link[href*="bot.css"]')) {
            const styleLink = document.createElement('link');
            styleLink.rel = 'stylesheet';
            styleLink.href = 'bot.css';
            document.head.appendChild(styleLink);
        }
    }

    /**
     * Construye e inyecta la estructura HTML del Chat
     */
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

                    <div class="chat-messages" id="stgChatMessages">
                        <!-- Los mensajes se cargarán aquí -->
                    </div>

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

    /**
     * Gestión de la lógica del Chat
     */
    function initChatLogic() {
        const chatToggle = document.getElementById('stgBotToggle');
        const chatWindow = document.getElementById('stgBotWindow');
        const chatClose = document.getElementById('stgBotClose');
        const chatMessages = document.getElementById('stgChatMessages');
        const chatInput = document.getElementById('stgChatInput');
        const sendBtn = document.getElementById('stgSendBtn');
        const notificationDot = document.getElementById('stgBotDot');

        // Función para abrir/cerrar chat
        function toggleChat() {
            chatWindow.classList.toggle('open');
            chatToggle.classList.toggle('open');
            if (notificationDot) notificationDot.style.display = 'none';
        }

        chatToggle.addEventListener('click', toggleChat);
        chatClose.addEventListener('click', toggleChat);

        /**
         * Añade un mensaje al área de chat
         */
        function addMessage(text, sender = 'user', hasSuggestions = false) {
            const msgDiv = document.createElement('div');
            msgDiv.className = `chat-message ${sender}`;
            
            // Procesar saltos de línea y texto
            msgDiv.innerHTML = text;

            if (hasSuggestions) {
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
        }

        /**
         * Simula la respuesta del Bot con un indicador de escritura
         */
        function botResponse(text) {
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

        /**
         * Lógica de procesamiento de mensajes (Keywords)
         */
        function handleSend() {
            const text = chatInput.value.trim();
            if (!text) return;

            addMessage(text, 'user');
            chatInput.value = '';

            const lowText = text.toLowerCase();
            
            // Simulación de inteligencia
            if (lowText.includes('precio') || lowText.includes('cuánto')) {
                botResponse('Nuestros servicios de soporte comienzan desde los **$25.000**. ¿Te gustaría ver un desglose completo de precios?');
            } else if (lowText.includes('ia') || lowText.includes('agente')) {
                botResponse('Desarrollamos agentes IA personalizados que pueden integrarse en web, WhatsApp o Telegram. ¡Aumentan la eficiencia en un 80%!');
            } else if (lowText.includes('soporte') || lowText.includes('reparar')) {
                botResponse('Ofrecemos soporte técnico de hardware y software. ¿Tu problema es con un equipo Windows, Mac o infraestructura de red?');
            } else {
                botResponse('Recibí tu mensaje. Un especialista de **PCSupport-STG** te contactará pronto. ¿Deseas agendar una llamada rápida?');
            }
        }

        /**
         * Manejo de sugerencias clicables
         */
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

        // Eventos de envío
        sendBtn.addEventListener('click', handleSend);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });

        // Mensaje de bienvenida inicial
        setTimeout(() => {
            addMessage(CONFIG.welcomeMessage, 'bot', true);
        }, 800);
    }

    // --- INICIALIZACIÓN ---
    function bootstrap() {
        loadDependencies();
        injectChatHTML();
        initChatLogic();
    }

    // Ejecutar cuando el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootstrap);
    } else {
        bootstrap();
    }

})();

