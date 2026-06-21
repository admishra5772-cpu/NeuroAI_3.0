const toggleSidebar = document.getElementById("toggleSidebar");
const sidebar = document.getElementById("sidebar");

if (toggleSidebar && sidebar) {
    toggleSidebar.addEventListener("click", () => {
        sidebar.classList.toggle("active");
    });
}

const sendBtn = document.getElementById("sendBtn");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");


/* =========================================
   ADD MESSAGE
========================================= */

function addMessage(text, type) {

    const message = document.createElement("div");

    message.classList.add("message");

    if (type === "user") {
        message.classList.add("user-message");
    } else {
        message.classList.add("ai-message");
    }

    message.innerHTML = text;

    chatBox.appendChild(message);

    scrollBottom();

    return message;
}


/* =========================================
   AUTO SCROLL
========================================= */

function scrollBottom() {
    chatBox.scrollTop = chatBox.scrollHeight;
}


/* =========================================
   SHOW TYPING
========================================= */

function showTyping() {

    const typing = document.createElement("div");

    typing.classList.add("message", "ai-message");

    typing.id = "typingLoader";

    typing.innerHTML = `
        <div class="typing">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;

    chatBox.appendChild(typing);

    scrollBottom();
}


/* =========================================
   REMOVE TYPING
========================================= */

function removeTyping() {

    const typing =
        document.getElementById("typingLoader");

    if (typing) {
        typing.remove();
    }
}


/* =========================================
   STREAM RESPONSE
========================================= */

function streamMessage(element, text) {

    let index = 0;

    element.classList.add("streaming");

    const interval = setInterval(() => {

        if (index < text.length) {

            element.innerHTML += text.charAt(index);

            index++;

            scrollBottom();

        } else {

            clearInterval(interval);

            element.classList.remove("streaming");
        }

    }, 15);
}


/* =========================================
   CALL SPRING BOOT API
========================================= */

async function callBackend(message) {

    showTyping();

    try {

        const response = await fetch(
            "http://localhost:8080/api/chat",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    message: message
                })
            }
        );

        removeTyping();

        if (!response.ok) {

            const aiMessage =
                addMessage("", "ai");

            streamMessage(
                aiMessage,
                "Server Error : " + response.status
            );

            return;
        }

        const data = await response.json();

        const aiMessage =
            addMessage("", "ai");

        streamMessage(
            aiMessage,
            data.response
        );

    } catch (error) {

        removeTyping();

        const aiMessage =
            addMessage("", "ai");

        streamMessage(
            aiMessage,
            "Unable to connect backend server."
        );

        console.error(error);
    }
}


/* =========================================
   SEND MESSAGE
========================================= */

function sendMessage() {

    const message =
        userInput.value.trim();

    if (message === "") return;

    addMessage(message, "user");

    userInput.value = "";

    callBackend(message);
}


/* =========================================
   BUTTON CLICK
========================================= */

sendBtn.addEventListener(
    "click",
    sendMessage
);


/* =========================================
   ENTER PRESS
========================================= */

userInput.addEventListener(
    "keypress",
    (e) => {

        if (e.key === "Enter") {
            sendMessage();
        }

    }
);