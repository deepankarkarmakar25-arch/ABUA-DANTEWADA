// assistant.js - Hyper-Advanced AI Assistant 2.0
function initAssistant(container) {
    container.innerHTML = `
        <div class="module-view assistant-view animate-in">
            <img src="file:///C:/Users/windows%2010/.gemini/antigravity/brain/9af7f78e-dc6a-486b-afe5-998969f7a31f/assistant_premium_bg_1772199870832.png" class="parallax-bg" alt="AI Background">
            <div class="ai-status glass-card mb-1 p-2" style="display: flex; align-items: center; justify-content: space-between;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span class="pulse-dot"></span>
                    <div>
                        <h3 style="font-size: 1rem; margin: 0;">ABUA AI (Quantum-Core)</h3>
                        <p id="ai-context-indicator" style="font-size: 0.65rem; opacity: 0.7; margin: 0;">Ready to assist...</p>
                    </div>
                </div>
                <button onclick="clearChat()" title="Reset Neural State" style="background: none; border: none; color: white;"><i class="fas fa-brain"></i></button>
            </div>

            <div class="ai-wave-container" id="assistant-waveform">
                <div class="ai-wave-bar"></div>
                <div class="ai-wave-bar" style="animation-delay: 0.1s"></div>
                <div class="ai-wave-bar" style="animation-delay: 0.2s"></div>
                <div class="ai-wave-bar" style="animation-delay: 0.3s"></div>
                <div class="ai-wave-bar" style="animation-delay: 0.4s"></div>
                <div class="ai-wave-bar" style="animation-delay: 0.15s"></div>
            </div>

            <div class="chat-container" id="chat-messages" style="height: 40vh; overflow-y: auto;">
                <div class="message ai-msg">
                    <div class="msg-content">नमस्ते! मैं आपका क्वांटम-पावर्ड असिस्टेंट हूँ। मैं देख सकता हूँ कि आप <strong>${appState.currentContext.toUpperCase()}</strong> में हैं। मैं आपकी कैसे मदद कर सकता हूँ?</div>
                </div>
            </div>

            <div class="chat-input-area glass-card" style="margin-top: 10px; display: flex; gap: 10px; align-items: center;">
                <input type="text" id="chat-input" placeholder="Type your query or speak..." style="flex: 1; background: none; border: none; color: white; padding: 10px;">
                <button id="send-btn" style="background: var(--secondary); border: none; border-radius: 50%; width: 40px; height: 40px; color: black; display: flex; align-items: center; justify-content: center;"><i class="fas fa-bolt"></i></button>
            </div>
        </div>
    `;

    const sendBtn = document.getElementById('send-btn');
    const input = document.getElementById('chat-input');
    const indicator = document.getElementById('ai-context-indicator');

    if (indicator) indicator.innerText = `Synchronized with ${appState.currentContext.toUpperCase()}`;

    sendBtn.onclick = handleChat;
    input.onkeypress = (e) => e.key === 'Enter' && handleChat();
}

function handleChat() {
    const input = document.getElementById('chat-input');
    const msg = input.value.trim();
    if (!msg) return;

    addMessage(msg, 'user-msg');
    input.value = '';

    // Advanced Thinking Simulation
    const waveform = document.getElementById('assistant-waveform');
    if (waveform) waveform.classList.add('active');

    setTimeout(() => {
        const response = getContextualAIResponse(msg);
        addMessage(response, 'ai-msg');
        if (window.speakAdvanced) window.speakAdvanced(response);
    }, 1200);
}

function addMessage(text, type) {
    const container = document.getElementById('chat-messages');
    if (!container) return;
    const div = document.createElement('div');
    div.className = `message ${type}`;
    div.innerHTML = `<div class="msg-content">${text}</div>`;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

function getContextualAIResponse(msg) {
    const m = msg.toLowerCase();
    const context = appState.currentContext;

    // Problem-Solving Solution Engine
    if (m.includes('dukaan') || m.includes('shop') || m.includes('sell')) {
        return "दंतेवाड़ा के कलाकारों के लिए हमने **'डिजिटल दुकान'** शुरू की है। आप अपनी पेंटिंग या हस्तशिल्प की फोटो यहाँ अपलोड कर सकते हैं और हम उसे वैश्विक बाजार (Global Market) में पहुंचाएंगे। क्या आप आज अपनी दुकान रजिस्टर करना चाहते हैं?";
    }
    if (m.includes('kheti') || m.includes('farmer') || m.includes('kisan')) {
        return "किसान भाइयों के लिए सुझाव: इस सीजन में **'कोदो-कुटकी'** की खेती बहुत लाभदायक है। सरकार इस पर MSP भी दे रही है। क्या आपको खाद या बीज केंद्र (Seed Center) का पता चाहिए?";
    }
    if (m.includes('problem') || m.includes('shikayat') || m.includes('help')) {
        return "मैं आपकी समस्या हल करने के लिए यहाँ हूँ। क्या आपको पानी, बिजली या सड़क से जुड़ी कोई सरकारी शिकायत (Grievance) दर्ज करनी है? मैं सीधे कलेक्टर ऑफिस के पोर्टल पर इसे लिंक कर सकता हूँ।";
    }

    // Context-Aware Logic
    if (context === 'market' || m.includes('buy') || m.includes('price')) {
        return "दंतेवाड़ा के ट्राइबल मार्केट में अभी 'बस्तर ढोकरा आर्ट' बहुत डिमांड में है। क्या आप मेरे लिए कुछ आर्डर करना चाहेंगे?";
    }
    if (context === 'map' || m.includes('where') || m.includes('location')) {
        return "मैं आपकी लाइव लोकेशन और आसपास के महत्वपूर्ण सरकारी केन्द्रों को देख सकता हूँ। क्या आपको रास्ता बताऊं?";
    }
    if (context === 'education' || m.includes('study') || m.includes('exam')) {
        return "जवांगा एजुकेशन सिटी के ताज़ा अपडेट के अनुसार, नए स्किल कोर्सेज शुरू हो गए हैं। क्या आप डिटेल देखना चाहेंगे?";
    }

    if (m.includes('hello') || m.includes('namaste')) return "नमस्ते! दंतेवाड़ा की सुपर-एप में आपका स्वागत है। बोलिए!";
    if (m.includes('dantewada')) return "दंतेवाड़ा छत्तीसगढ़ का एक बहुत ही खूबसूरत और सांस्कृतिक जिला है। यहाँ माँ दंतेश्वरी का मंदिर और जवांगा एजुकेशन सिटी जैसे महत्वपूर्ण स्थान हैं।";
    return "यह एक बहुत ही उन्नत सवाल है। मैं आपके लिए डेटा एनालाइज कर रहा हूँ।";
}

window.clearChat = () => {
    const container = document.getElementById('chat-messages');
    if (container) container.innerHTML = '<div class="message ai-msg"><div class="msg-content">Neural state cleared. Ready for new input.</div></div>';
};
