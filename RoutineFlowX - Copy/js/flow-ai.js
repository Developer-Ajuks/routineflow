// ==========================================
// ROUTINEFLOW - FLOW AI V1
// ==========================================

const aiInput = document.getElementById("aiInput");
const sendAI = document.getElementById("sendAI");
const chatMessages = document.getElementById("chatMessages");


// ==========================================
// ADD MESSAGE TO CHAT
// ==========================================

function addMessage(text, type) {

    const message = document.createElement("div");

    message.className =
        type === "user"
            ? "user-message message"
            : "ai-message message";


    if (type === "user") {

        message.innerHTML = `

            <div class="message-content">

                <strong>You</strong>

                <p></p>

            </div>

        `;

        // show what the user typed as plain text, not as HTML
        message.querySelector("p").textContent = text;

    } else {

        message.innerHTML = `

            <div class="message-icon">
                ✦
            </div>

            <div class="message-content">

                <strong>Flow AI</strong>

                <p>${text}</p>

            </div>

        `;

    }


    chatMessages.appendChild(message);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// ==========================================
// FLOW AI BRAIN
// ==========================================

function flowAI(message) {

    const text = message.toLowerCase();


    // GREETING

    if (/\b(hello|hi|hey)\b/.test(text)) {

        return `
            Hey! 👋<br><br>
            I'm Flow AI. Tell me what you have going on today,
            and I'll help you organize it.
        `;

    }


    // ROUTINE REQUEST

    if (
        text.includes("routine") ||
        text.includes("schedule") ||
        text.includes("plan my day")
    ) {

        return `
            Absolutely! 🧠<br><br>

            Tell me:
            <br>
            • What time you wake up
            <br>
            • School/work timings
            <br>
            • Things you need to do
            <br>
            • When you want to sleep
            <br><br>

            I'll use that information to build your routine.
        `;

    }


    // STUDY

    if (
        text.includes("study") ||
        text.includes("homework")
    ) {

        return `
            📚 Let's organize your study time.<br><br>

            Tell me what you need to study,
            how much time you have, and any fixed
            activities you already have today.
        `;

    }


    // WORKOUT

    if (
        text.includes("workout") ||
        text.includes("exercise") ||
        text.includes("gym")
    ) {

        return `
            💪 Nice! We can fit your workout into your routine.<br><br>

            Tell me how long you want to work out
            and roughly when you'd like to do it.
        `;

    }


    // SLEEP

    if (
        text.includes("sleep") ||
        text.includes("bed")
    ) {

        return `
            😴 Sleep is important for your routine.<br><br>

            Tell me your preferred wake-up and
            sleep times and I'll use them when
            planning your day.
        `;

    }


    // DEFAULT

    return `
        I understand you're telling me about your day. 👀<br><br>

        Keep going — tell me more about your
        tasks, timings, goals, or anything else
        you want included in your routine.
    `;
}


// ==========================================
// SEND MESSAGE
// ==========================================

function sendMessage() {

    const message = aiInput.value.trim();

    if (!message) return;


    // USER MESSAGE

    addMessage(message, "user");

    aiInput.value = "";


    // AI THINKING DELAY

    setTimeout(() => {

        const response = flowAI(message);

        addMessage(response, "ai");

    }, 500);

}


// ==========================================
// SEND BUTTON
// ==========================================

if (sendAI) {

    sendAI.addEventListener("click", sendMessage);

}


// ==========================================
// ENTER KEY
// ==========================================

if (aiInput) {

    aiInput.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {

            sendMessage();

        }

    });

}


// ==========================================
// QUICK PROMPTS
// ==========================================

function sendQuickPrompt(text) {

    aiInput.value = text;

    sendMessage();

}