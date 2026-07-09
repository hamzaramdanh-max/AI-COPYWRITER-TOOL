// تم تحديث مفتاح الـ API بنجاح 🤖
const GEMINI_API_KEY = "AQ.Ab8RN6JtZ3TBt1at8l5_d7M3k9tiHYBpisN8Dzjt50a6veChYA"; 

// دالة تبديل الثيم (Dark / Light)
function toggleTheme() {
    const body = document.body;
    const themeBtn = document.getElementById('theme-toggle');
    body.classList.toggle('light-mode');
    if(body.classList.contains('light-mode')) {
        themeBtn.innerText = "🌙 Dark Mode";
    } else {
        themeBtn.innerText = "☀️ Light Mode";
    }
}

// دالة تحديث العداد
function updateCounter(text) {
    const charCount = text.length;
    const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
    document.getElementById('word-count').innerText = wordCount;
    document.getElementById('char-count').innerText = charCount;
}

// دالة تأثير الكتابة التدريجية (Typing Effect)
function typeWriterEffect(element, text, speed, callback) {
    element.innerText = "";
    let i = 0;
    function type() {
        if (i < text.length) {
            element.innerText += text.charAt(i);
            updateCounter(element.innerText);
            i++;
            setTimeout(type, speed);
        } else {
            if (callback) callback();
        }
    }
    type();
}

// دالة توليد المحتوى الحقيقي بالذكاء الاصطناعي
async function generateContent() {
    const btn = document.getElementById('generate-btn');
    const skeleton = document.getElementById('skeleton-loader');
    const resultText = document.getElementById('generated-text');
    const promptInput = document.getElementById('prompt-input').value;
    
    const contentTypeSelect = document.getElementById('content-type');
    const toneVoiceSelect = document.getElementById('tone-voice');
    
    const contentTypes = [
        "Product Description", "Blog Post", "YouTube Video Script", 
        "Facebook Ad / Post", "Instagram Caption", "TikTok Video Idea", 
        "Twitter (X) Thread", "Email Newsletter"
    ];
    
    const toneVoices = [
        "Professional & Formal", "Witty & Humorous", 
        "Persuasive & Salesy", "Friendly & Conversational"
    ];

    const contentType = contentTypes[contentTypeSelect.selectedIndex] || "Digital Content";
    const toneVoice = toneVoices[toneVoiceSelect.selectedIndex] || "Professional";

    if(promptInput.trim() === "") {
        alert("Please enter a topic first!");
        return;
    }

    btn.innerText = "AI is thinking... 🧠";
    btn.style.opacity = "0.7";
    btn.disabled = true;
    resultText.classList.add('hidden');
    skeleton.classList.remove('hidden');

    const systemPrompt = `You are an elite, world-class copywriting expert. Write a highly optimized, engaging, and professional ${contentType} using a ${toneVoice} tone based on this topic: "${promptInput}". 
    CRITICAL INSTRUCTIONS: 
    1. Return ONLY the final generated copy text result.
    2. Do NOT include introductory phrases.
    3. Do NOT use markdown code blocks. Just raw, clean text.`;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                contents: [{ parts: [{ text: systemPrompt }] }]
            })
        });

        const data = await response.json();
        
        if (!data.candidates || !data.candidates[0].content.parts[0].text) {
            throw new Error("Invalid response from API");
        }
        
        const aiResponse = data.candidates[0].content.parts[0].text;

        skeleton.classList.add('hidden');
        resultText.classList.remove('hidden');
        
        typeWriterEffect(resultText, aiResponse, 8, () => {
            btn.innerText = "Generate Content 🪄";
            btn.style.opacity = "1";
            btn.disabled = false;
        });

    } catch (error) {
        console.error("Error details:", error);
        alert("API Error: Please check your API Key in script.js and ensure you have internet access.");
        
        skeleton.classList.add('hidden');
        resultText.classList.remove('hidden');
        btn.innerText = "Generate Content 🪄";
        btn.style.opacity = "1";
        btn.disabled = false;
    }
}

// باقي الدوال (نسخ، تحميل، إلخ) تبقى كما هي بدون تغيير
function copyText() {
    const textToCopy = document.getElementById('generated-text').innerText;
    if(textToCopy === "Your generated content will appear here..." || textToCopy.trim() === "") return;
    navigator.clipboard.writeText(textToCopy).then(() => {
        const toast = document.getElementById('toast');
        toast.classList.add('show');
        setTimeout(() => { toast.classList.remove('show'); }, 3000);
    });
}

function listenText() {
    const textToRead = document.getElementById('generated-text').innerText;
    if(textToRead === "Your generated content will appear here..." || textToRead.trim() === "") return;
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(textToRead);
    window.speechSynthesis.speak(speech);
}

function downloadTXT() {
    const textToSave = document.getElementById('generated-text').innerText;
    if(textToSave === "Your generated content will appear here..." || textToSave.trim() === "") return;
    const blob = new Blob([textToSave], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Content.txt";
    link.click();
}

function downloadPDF() {
    const element = document.getElementById('generated-text');
    html2pdf().from(element).save('Content.pdf');
}