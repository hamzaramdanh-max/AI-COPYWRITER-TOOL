// فتح وإغلاق لوحة الـ API
function toggleSettings() {
    const panel = document.getElementById('settings-panel');
    panel.style.display = (panel.style.display === 'block') ? 'none' : 'block';
}

// توليد المحتوى بالذكاء الاصطناعي الحقيقي أو البديل فائق الذكاء
async function generateAIContent() {
    const promptInput = document.getElementById('prompt').value.trim();
    const contentType = document.getElementById('content-type').value;
    const toneSelect = document.getElementById('tone').value;
    const aiResponse = document.getElementById('ai-response');
    const generateBtn = document.getElementById('generate-btn');
    const apiKey = document.getElementById('api-key').value.trim();
    const modeBadge = document.getElementById('mode-badge');

    if (promptInput === "") {
        alert("Please enter a topic or keyword first!");
        return;
    }

    generateBtn.innerText = "AI is thinking... 🤖";
    generateBtn.disabled = true;
    aiResponse.innerText = "Analyzing keywords, processing semantic structures, and crafting premium copy...";

    setTimeout(async () => {
        let finalResult = "";

        if (apiKey !== "") {
            try {
                const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: `Write a highly engaging ${contentType} with a ${toneSelect} tone about this topic: "${promptInput}". Make it ready for marketing.` }] }]
                    })
                });
                const data = await response.json();
                finalResult = data.candidates[0].content.parts[0].text;
                
                // تحديث الإشارة لتؤكد أنه يعمل بشكل حقيقي
                modeBadge.innerText = "🟢 Live AI Mode";
                modeBadge.className = "mode-badge live";
            } catch (error) {
                finalResult = `⚠️ Connection Error: Your API key might be invalid. Returning to Smart Simulation Mode instead:\n\n` + runSmartSimulation(contentType, toneSelect, promptInput);
                modeBadge.innerText = "⚠️ Demo Mode";
                modeBadge.className = "mode-badge demo";
            }
        } else {
            finalResult = runSmartSimulation(contentType, toneSelect, promptInput);
            modeBadge.innerText = "⚠️ Demo Mode";
            modeBadge.className = "mode-badge demo";
        }

        aiResponse.innerText = finalResult;
        generateBtn.innerText = "Generate Content ✨";
        generateBtn.disabled = false;
        updateWordCount(finalResult);
    }, 1500);
}

function runSmartSimulation(type, tone, prompt) {
    const timeNow = new Date().getFullYear();
    
    const intros = [
        `Looking to master "${prompt}"? You're in the perfect place.`,
        `Let's talk about "${prompt}". It's completely reshaping the industry right now.`,
        `Unlocking the hidden power of "${prompt}" is easier than you think.`
    ];
    
    const bodies = [
        `When managing ${prompt}, the core secret lies in hyper-consistency and modern analytics. By choosing a ${tone} strategy, you ensure maximum brand impact.`,
        `Most creators completely fail at ${prompt} because they lack structure. Utilizing a dedicated workflow optimized for a ${tone} execution guarantees immediate attention.`
    ];
    
    const conclusions = [
        `🎯 Key Takeaway: Don't wait for tomorrow. Start implementation of your new ${type} strategy today and dominate the competition!`,
        `🚀 Ready to scale? Leave a comment below if you want to take your ${prompt} game to the absolute next level in ${timeNow}!`
    ];

    const randomIntro = intros[Math.floor(Math.random() * intros.length)];
    const randomBody = bodies[Math.floor(Math.random() * bodies.length)];
    const randomConclusion = conclusions[Math.floor(Math.random() * conclusions.length)];

    return `■ ${type.toUpperCase()} [${tone.toUpperCase()}]\n\n${randomIntro}\n\n${randomBody}\n\n${randomConclusion}`;
}

function updateWordCount(text) {
    if (!text || text.includes("Your generated content")) {
        document.getElementById('word-count').innerText = `Words: 0`;
        return;
    }
    const words = text.trim().split(/\s+/).length;
    document.getElementById('word-count').innerText = `Words: ${words}`;
}

function copyToClipboard() {
    const text = document.getElementById('ai-response').innerText;
    const copyBtn = document.getElementById('copy-btn');
    if (text.includes("Your generated content")) return;
    
    navigator.clipboard.writeText(text).then(() => {
        copyBtn.innerText = "Copied! ✓";
        copyBtn.disabled = true;
        
        const toast = document.getElementById('toast');
        toast.classList.add('show');
        
        setTimeout(() => {
            copyBtn.innerText = "Copy";
            copyBtn.disabled = false;
            toast.classList.remove('show');
        }, 2000);
    });
}

function downloadFile(type) {
    const text = document.getElementById('ai-response').innerText;
    if (text.includes("Your generated content")) {
        alert("Please generate some content first!");
        return;
    }
    
    if (type === 'txt') {
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `AI_CopyWriter_Export.txt`;
        a.click();
    } else if (type === 'pdf') {
        const printWindow = window.open('', '', 'height=600,width=800');
        printWindow.document.write('<html><head><title>AI Generated Content Document</title>');
        printWindow.document.write('<style>body{font-family:sans-serif;padding:40px;line-height:1.6;color:#0f172a;}pre{white-space:pre-wrap;font-size:16px;background:#f1f5f9;padding:20px;border-radius:8px;}</style></head><body>');
        printWindow.document.write('<h2>AI CopyWriter Pro - Exported Asset</h2><hr><br>');
        printWindow.document.write('<pre>' + text + '</pre>');
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        printWindow.print();
    }
}

function speakText() {
    const text = document.getElementById('ai-response').innerText;
    const listenBtn = document.getElementById('listen-btn');
    if (text.includes("Your generated content")) return;
    
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    
    listenBtn.innerText = "🔊 Playing...";
    listenBtn.disabled = true;
    
    window.speechSynthesis.speak(utterance);
    
    utterance.onend = () => {
        listenBtn.innerText = "🔊 Listen";
        listenBtn.disabled = false;
    };
}

function openCheckout(planName) {
    document.getElementById('selected-plan').innerText = planName;
    document.getElementById('checkout-modal').style.display = 'flex';
}

function closeCheckout() {
    document.getElementById('checkout-modal').style.display = 'none';
}

function simulatePaymentSuccess() {
    alert("🎉 Payment Simulation Successful! This is a UI demo only.");
    closeCheckout();
}