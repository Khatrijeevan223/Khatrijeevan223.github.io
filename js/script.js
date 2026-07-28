/* ===================================
   SCROLL-REVEAL ANIMATION
=================================== */

const revealElements =
    document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.2
    }
);

revealElements.forEach((element) => {
    observer.observe(element);
});

/* ===================================
   PORTFOLIO AI ELEMENTS
=================================== */

const aiForm =
    document.getElementById("ai-form");

const questionInput =
    document.getElementById("ai-question");

const chatMessages =
    document.getElementById("chat-messages");

const typingIndicator =
    document.getElementById("typing-indicator");

const submitButton =
    document.getElementById("ai-submit-button");

const characterCount =
    document.getElementById("character-count");

const questionChips =
    document.querySelectorAll(".question-chip");

/* ===================================
   CHARACTER COUNTER
=================================== */

questionInput.addEventListener("input", () => {
    const currentLength =
        questionInput.value.length;

    characterCount.textContent =
        `${currentLength}/300`;
});

/* ===================================
   SUGGESTED QUESTIONS
=================================== */

questionChips.forEach((chip) => {
    chip.addEventListener("click", () => {
        /*
            Read the question from the button's
            data-question attribute.
        */

        questionInput.value =
            chip.dataset.question;

        characterCount.textContent =
            `${questionInput.value.length}/300`;

        /*
            Submit the AI form automatically.
        */

        aiForm.requestSubmit();
    });
});

/* ===================================
   SUBMIT QUESTION
=================================== */

aiForm.addEventListener(
    "submit",
    async (event) => {
        /*
            Prevent the browser from refreshing.
        */

        event.preventDefault();

        const question =
            questionInput.value.trim();

        /*
            Do nothing if the input is empty.
        */

        if (question === "") {
            return;
        }

        /*
            Display the visitor's question.
        */

        addMessage(question, "user");

        /*
            Clear the textarea and counter.
        */

        questionInput.value = "";
        characterCount.textContent = "0/300";

        /*
            Show the loading animation.
        */

        setLoadingState(true);

        try {
            /*
                Send the question to ASP.NET Core
                and wait for its answer.
            */

            const answer =
                await askPortfolioApi(question);

            /*
                Hide the loading state.
            */

            setLoadingState(false);

            /*
                Display the backend's response.
            */

            addMessage(answer, "assistant");
        } catch (error) {
             console.error(
        "Portfolio API error:",
        error
    );

    setLoadingState(false);

    addMessage(
        error.message ||
        "The portfolio assistant encountered an unknown error.",
        "assistant"
    );
        }
    }
);

/* ===================================
   ADD CHAT MESSAGE
=================================== */

function addMessage(message, sender) {
    /*
        Create the outside message container.
    */

    const messageElement =
        document.createElement("div");

    messageElement.classList.add(
        "chat-message",
        sender === "user"
            ? "user-message"
            : "assistant-message"
    );

    /*
        Create the message avatar.
    */

    const avatarElement =
        document.createElement("div");

    avatarElement.className =
        "message-avatar";

    avatarElement.textContent =
        sender === "user" ? "You" : "AI";

    /*
        Create the message content container.
    */

    const contentElement =
        document.createElement("div");

    contentElement.className =
        "message-content";

    /*
        Create the message author.
    */

    const authorElement =
        document.createElement("span");

    authorElement.className =
        "message-author";

    authorElement.textContent =
        sender === "user"
            ? "You"
            : "Jeevan AI";

    /*
        Create the message paragraph.
    */

    const paragraphElement =
        document.createElement("p");

    /*
        textContent safely displays the text
        without interpreting it as HTML.
    */

    paragraphElement.textContent =
        message;

    /*
        Place the author and paragraph
        inside the message content.
    */

    contentElement.append(
        authorElement,
        paragraphElement
    );

    /*
        Place the avatar and content inside
        the complete message.
    */

    messageElement.append(
        avatarElement,
        contentElement
    );

    /*
        Add the message to the chat window.
    */

    chatMessages.appendChild(
        messageElement
    );

    /*
        Automatically scroll to the newest
        message.
    */

    chatMessages.scrollTop =
        chatMessages.scrollHeight;
}

/* ===================================
   LOADING STATE
=================================== */

function setLoadingState(isLoading) {
    /*
        Show the typing indicator while loading.
    */

    typingIndicator.hidden =
        !isLoading;

    /*
        Prevent repeated requests.
    */

    submitButton.disabled =
        isLoading;

    questionInput.disabled =
        isLoading;

    if (isLoading) {
        chatMessages.scrollTop =
            chatMessages.scrollHeight;
    } else {
        questionInput.focus();
    }
}

/* ===================================
   CALL ASP.NET CORE API
=================================== */

async function askPortfolioApi(question) {
    /*
        Send an HTTP POST request to
        the ASP.NET Core backend.
    */

    const apiUrl =
        "http://localhost:5063/api/portfolio-chat";

    const response = await fetch(apiUrl, {
        method: "POST",

        headers: {
            "Content-Type":
                "application/json"
        },

        body: JSON.stringify({
            question: question
        })
    });

    /*
        Convert the JSON response into
        a JavaScript object.
    */

    const data =
        await response.json();

    /*
        response.ok is true for successful
        HTTP status codes such as 200.
    */

    if (!response.ok) {
        throw new Error(
            data.error ||
            "The portfolio API request failed."
        );
    }

    /*
        Return the answer property from either
        camelCase or PascalCase responses.
    */

    return data.answer ?? data.Answer;
}