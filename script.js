 // =========================================
// STUDYMATE AI - MAIN JAVASCRIPT
// =========================================


// =========================================
// GET HTML ELEMENTS
// =========================================

const toolButtons = document.querySelectorAll(".tool-button");

const userInput = document.getElementById("userInput");

const generateButton = document.getElementById("generateButton");

const responseContent = document.getElementById("responseContent");

const responseStatus = document.getElementById("responseStatus");

const toolDescription = document.getElementById("toolDescription");

const inputLabel = document.getElementById("inputLabel");

const characterCount = document.getElementById("characterCount");

const exampleButtons = document.querySelectorAll(".example-button");


// =========================================
// CURRENT TOOL
// =========================================

let currentTool = "explain";


// =========================================
// TOOL INFORMATION
// =========================================

const toolInformation = {

    explain: {
        title: "Explain Topic",
        description:
            "Understand difficult topics in simple and clear language.",
        label:
            "What topic would you like me to explain?",
        placeholder:
            "Example: Explain normalization in DBMS in simple English..."
    },


    notes: {
        title: "Generate Notes",
        description:
            "Create clear and organized study notes from any topic.",
        label:
            "What topic should I create notes for?",
        placeholder:
            "Example: Create notes on Operating System..."
    },


    mcqs: {
        title: "Generate MCQs",
        description:
            "Create practice multiple-choice questions for exam preparation.",
        label:
            "Which topic should I create MCQs about?",
        placeholder:
            "Example: Create 10 MCQs on Computer Networks..."
    },


    summary: {
        title: "Summarize",
        description:
            "Turn long text into a short and easy-to-understand summary.",
        label:
            "Paste the text you want to summarize.",
        placeholder:
            "Paste your text here..."
    },


    planner: {
        title: "Study Planner",
        description:
            "Create a simple study plan for your subjects.",
        label:
            "Tell me about your subjects and available study time.",
        placeholder:
            "Example: I have DBMS, OS and Computer Networks. I have 3 hours per day..."
    },


    exam: {
        title: "Exam Preparation",
        description:
            "Prepare important questions and revision material for exams.",
        label:
            "Which subject or topic are you preparing for?",
        placeholder:
            "Example: Help me prepare for my DBMS exam..."
    }

};


// =========================================
// TOOL BUTTONS
// =========================================

toolButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active state
        toolButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });


        // Activate selected button
        button.classList.add("active");


        // Get selected tool
        currentTool = button.dataset.tool;


        // Get tool information
        const information =
            toolInformation[currentTool];


        // Update description
        toolDescription.textContent =
            information.description;


        // Update label
        inputLabel.textContent =
            information.label;


        // Update placeholder
        userInput.placeholder =
            information.placeholder;


        // Clear previous response
        responseContent.innerHTML = `

            <div class="empty-response">

                <div class="empty-icon">
                    🧠
                </div>

                <h3>
                    Ready for ${information.title}
                </h3>

                <p>
                    Enter your topic above and click Generate.
                </p>

            </div>

        `;


        // Reset status
        responseStatus.textContent = "Ready";

    });

});


// =========================================
// CHARACTER COUNTER
// =========================================

userInput.addEventListener("input", function() {

    const length = userInput.value.length;

    characterCount.textContent =
        `${length} characters`;

});


// =========================================
// GENERATE BUTTON
// =========================================

generateButton.addEventListener("click", function() {

    const input =
        userInput.value.trim();


    // Check empty input
    if (input === "") {

        alert("Please enter a topic or question first.");

        userInput.focus();

        return;

    }


    // Disable button
    generateButton.disabled = true;

    generateButton.textContent =
        "Generating...";


    // Update status
    responseStatus.textContent =
        "Working";


    // Loading screen
    responseContent.innerHTML = `

        <div class="empty-response">

            <div class="empty-icon">
                🤖
            </div>

            <h3>
                StudyMate is preparing your response...
            </h3>

            <p>
                Please wait a moment.
            </p>

        </div>

    `;


    // Small delay to simulate processing
    setTimeout(function() {

        generateResponse(input);


        // Enable button again
        generateButton.disabled = false;

        generateButton.textContent =
            "Generate ✨";


        responseStatus.textContent =
            "Ready";

    }, 1000);

});


// =========================================
// MAIN RESPONSE FUNCTION
// =========================================

function generateResponse(input) {

    // Find topic in knowledge.js
    const knowledge =
        typeof findKnowledge === "function"
            ? findKnowledge(input)
            : null;


    // =====================================
    // EXPLAIN TOPIC
    // =====================================

    if (currentTool === "explain") {

        if (knowledge) {

            showKnowledgeResponse(
                knowledge,
                input
            );

        }

        else {

            showGenericExplanation(input);

        }

        return;
    }


    // =====================================
    // NOTES
    // =====================================

    if (currentTool === "notes") {

        if (knowledge) {

            showNotesResponse(
                knowledge,
                input
            );

        }

        else {

            showGenericNotes(input);

        }

        return;
    }


    // =====================================
    // MCQS
    // =====================================

    if (currentTool === "mcqs") {

        if (knowledge) {

            showMCQResponse(
                knowledge,
                input
            );

        }

        else {

            showGenericMCQs(input);

        }

        return;
    }


    // =====================================
    // SUMMARY
    // =====================================

    if (currentTool === "summary") {

        showSummaryResponse(input);

        return;
    }


    // =====================================
    // STUDY PLANNER
    // =====================================

    if (currentTool === "planner") {

        showPlannerResponse(input);

        return;
    }


    // =====================================
    // EXAM PREPARATION
    // =====================================

    if (currentTool === "exam") {

        if (knowledge) {

            showExamResponse(
                knowledge,
                input
            );

        }

        else {

            showGenericExamResponse(input);

        }

        return;
    }

}


// =========================================
// KNOWLEDGE BASE RESPONSE
// =========================================

function showKnowledgeResponse(knowledge, input) {

    responseContent.innerHTML = `

        <div class="ai-result">

            <h2>
                💡 ${knowledge.title}
            </h2>


            <div class="result-topic">

                <strong>Topic:</strong>

                ${escapeHTML(input)}

            </div>


            <hr>


            <h3>
                📌 Definition
            </h3>

            <p>
                ${knowledge.definition}
            </p>


            <h3>
                🔑 Key Points
            </h3>

            <ul>

                ${knowledge.points
                    .map(function(point) {
                        return `<li>${point}</li>`;
                    })
                    .join("")}

            </ul>


            <h3>
                📚 Simple Example
            </h3>

            <p>
                ${knowledge.example}
            </p>


            <h3>
                📝 Exam Tip
            </h3>

            <div class="exam-tip">

                <strong>Remember:</strong>

                ${knowledge.examTip}

            </div>


            <div class="development-note">

                <strong>
                    StudyMate Knowledge Base:
                </strong>

                This answer was generated from
                StudyMate's built-in study material.

            </div>

        </div>

    `;

}


// =========================================
// NOTES RESPONSE
// =========================================

function showNotesResponse(knowledge, input) {

    responseContent.innerHTML = `

        <div class="ai-result">

            <h2>
                📝 Study Notes
            </h2>


            <div class="result-topic">

                <strong>Topic:</strong>

                ${escapeHTML(input)}

            </div>


            <hr>


            <h3>
                📌 Definition
            </h3>

            <p>
                ${knowledge.definition}
            </p>


            <h3>
                🔑 Important Points
            </h3>

            <ol>

                ${knowledge.points
                    .map(function(point) {
                        return `<li>${point}</li>`;
                    })
                    .join("")}

            </ol>


            <h3>
                📚 Example
            </h3>

            <p>
                ${knowledge.example}
            </p>


            <h3>
                ⭐ Quick Revision
            </h3>

            <div class="exam-tip">

                ${knowledge.examTip}

            </div>


            <div class="development-note">

                <strong>
                    StudyMate Knowledge Base:
                </strong>

                These notes are generated from
                the built-in study material.

            </div>

        </div>

    `;

}


// =========================================
// MCQ RESPONSE
// =========================================

function showMCQResponse(knowledge, input) {

    const points = knowledge.points;

    let question1 =
        points.length > 0
            ? points[0]
            : knowledge.definition;


    let question2 =
        points.length > 1
            ? points[1]
            : knowledge.example;


    responseContent.innerHTML = `

        <div class="ai-result">

            <h2>
                ❓ Practice MCQs
            </h2>


            <div class="result-topic">

                <strong>Topic:</strong>

                ${escapeHTML(input)}

            </div>


            <hr>


            <div class="mcq">

                <p>
                    <strong>
                        1. Which statement is correct about
                        ${escapeHTML(input)}?
                    </strong>
                </p>

                <p>
                    A. ${escapeHTML(question1)}
                </p>

                <p>
                    B. It has no practical use.
                </p>

                <p>
                    C. It is unrelated to computers.
                </p>

                <p>
                    D. None of the above.
                </p>

                <p class="answer">

                    ✅ Answer: A

                </p>

            </div>


            <div class="mcq">

                <p>
                    <strong>
                        2. Which statement is related to
                        ${escapeHTML(input)}?
                    </strong>
                </p>

                <p>
                    A. It cannot be used in computer science.
                </p>

                <p>
                    B. ${escapeHTML(question2)}
                </p>

                <p>
                    C. It has no importance.
                </p>

                <p>
                    D. None of these.
                </p>

                <p class="answer">

                    ✅ Answer: B

                </p>

            </div>


            <div class="development-note">

                <strong>
                    StudyMate Knowledge Base:
                </strong>

                These are demonstration MCQs
                based on the built-in topic information.

            </div>

        </div>

    `;

}


// =========================================
// GENERIC EXPLANATION
// =========================================

function showGenericExplanation(input) {

    responseContent.innerHTML = `

        <div class="ai-result">

            <h2>
                💡 Explanation
            </h2>


            <div class="result-topic">

                <strong>Topic:</strong>

                ${escapeHTML(input)}

            </div>


            <hr>


            <h3>
                📌 Definition
            </h3>

            <p>

                ${escapeHTML(input)} is a topic that can be
                understood by studying its definition,
                characteristics, working and examples.

            </p>


            <h3>
                🔑 Key Points
            </h3>

            <ul>

                <li>
                    Learn the basic definition.
                </li>

                <li>
                    Understand the main concepts.
                </li>

                <li>
                    Study important characteristics.
                </li>

                <li>
                    Learn practical examples.
                </li>

                <li>
                    Revise the topic before your examination.
                </li>

            </ul>


            <h3>
                📝 Exam Tip
            </h3>

            <div class="exam-tip">

                Start your answer with a definition,
                followed by key points and an example.

            </div>


            <div class="development-note">

                <strong>
                    Development Mode:
                </strong>

                This topic is not currently in the
                built-in knowledge base.

            </div>

        </div>

    `;

}


// =========================================
// GENERIC NOTES
// =========================================

function showGenericNotes(input) {

    responseContent.innerHTML = `

        <div class="ai-result">

            <h2>
                📝 Study Notes
            </h2>


            <div class="result-topic">

                <strong>Topic:</strong>

                ${escapeHTML(input)}

            </div>


            <hr>


            <h3>
                📌 Introduction
            </h3>

            <p>

                Study the basic definition and purpose
                of ${escapeHTML(input)}.

            </p>


            <h3>
                🔑 Important Areas
            </h3>

            <ol>

                <li>
                    Definition
                </li>

                <li>
                    Main concepts
                </li>

                <li>
                    Important characteristics
                </li>

                <li>
                    Working
                </li>

                <li>
                    Examples
                </li>

            </ol>


            <div class="development-note">

                <strong>
                    Development Mode:
                </strong>

                Detailed notes for this topic
                have not been added yet.

            </div>

        </div>

    `;

}


// =========================================
// GENERIC MCQs
// =========================================

function showGenericMCQs(input) {

    responseContent.innerHTML = `

        <div class="ai-result">

            <h2>
                ❓ Practice MCQs
            </h2>


            <div class="result-topic">

                <strong>Topic:</strong>

                ${escapeHTML(input)}

            </div>


            <hr>


            <div class="mcq">

                <p>
                    <strong>
                        1. Which statement best describes
                        ${escapeHTML(input)}?
                    </strong>
                </p>

                <p>A. Option A</p>
                <p>B. Option B</p>
                <p>C. Option C</p>
                <p>D. Option D</p>

                <p class="answer">
                    ✅ Answer: Add topic-specific content.
                </p>

            </div>


            <div class="development-note">

                <strong>
                    Development Mode:
                </strong>

                Topic-specific MCQs are not
                currently available.

            </div>

        </div>

    `;

}


// =========================================
// SUMMARY
// =========================================

function showSummaryResponse(input) {

    const text =
        escapeHTML(input);


    responseContent.innerHTML = `

        <div class="ai-result">

            <h2>
                📖 Summary
            </h2>


            <hr>


            <h3>
                📌 Text Received
            </h3>

            <p>
                ${text}
            </p>


            <h3>
                🔑 Summary Process
            </h3>

            <ul>

                <li>
                    Identify the main idea.
                </li>

                <li>
                    Remove unnecessary information.
                </li>

                <li>
                    Keep important facts.
                </li>

                <li>
                    Present the information clearly.
                </li>

            </ul>


            <div class="development-note">

                <strong>
                    Development Mode:
                </strong>

                Automatic AI summarization can be
                connected later.

            </div>

        </div>

    `;

}


// =========================================
// STUDY PLANNER
// =========================================

function showPlannerResponse(input) {

    responseContent.innerHTML = `

        <div class="ai-result">

            <h2>
                📅 Study Planner
            </h2>


            <div class="result-topic">

                <strong>
                    Your requirements:
                </strong>

                ${escapeHTML(input)}

            </div>


            <hr>


            <h3>
                📚 Suggested Study Structure
            </h3>


            <div class="study-plan">

                <div>

                    <strong>
                        Session 1
                    </strong>

                    <span>
                        Learn basic concepts
                    </span>

                </div>


                <div>

                    <strong>
                        Session 2
                    </strong>

                    <span>
                        Study important topics
                    </span>

                </div>


                <div>

                    <strong>
                        Session 3
                    </strong>

                    <span>
                        Practice questions
                    </span>

                </div>


                <div>

                    <strong>
                        Session 4
                    </strong>

                    <span>
                        Revise everything
                    </span>

                </div>

            </div>


            <div class="exam-tip">

                💡 Take short breaks and revise
                previously learned topics.

            </div>


            <div class="development-note">

                <strong>
                    Development Mode:
                </strong>

                A personalized AI study planner
                can be connected later.

            </div>

        </div>

    `;

}


// =========================================
// EXAM PREPARATION
// =========================================

function showExamResponse(knowledge, input) {

    responseContent.innerHTML = `

        <div class="ai-result">

            <h2>
                🎯 Exam Preparation
            </h2>


            <div class="result-topic">

                <strong>
                    Subject / Topic:
                </strong>

                ${escapeHTML(input)}

            </div>


            <hr>


            <h3>
                📌 Important Definition
            </h3>

            <p>
                ${knowledge.definition}
            </p>


            <h3>
                📋 Preparation Checklist
            </h3>

            <ul class="checklist">

                <li>
                    ☐ Learn the definition
                </li>

                <li>
                    ☐ Learn the important points
                </li>

                <li>
                    ☐ Understand the example
                </li>

                <li>
                    ☐ Practice short questions
                </li>

                <li>
                    ☐ Practice long questions
                </li>

                <li>
                    ☐ Practice MCQs
                </li>

                <li>
                    ☐ Do final revision
                </li>

            </ul>


            <h3>
                ⭐ Exam Tip
            </h3>

            <div class="exam-tip">

                ${knowledge.examTip}

            </div>


            <div class="development-note">

                <strong>
                    StudyMate Knowledge Base:
                </strong>

                This preparation material uses
                the built-in study content.

            </div>

        </div>

    `;

}


// =========================================
// GENERIC EXAM PREPARATION
// =========================================

function showGenericExamResponse(input) {

    responseContent.innerHTML = `

        <div class="ai-result">

            <h2>
                🎯 Exam Preparation
            </h2>


            <div class="result-topic">

                <strong>
                    Subject / Topic:
                </strong>

                ${escapeHTML(input)}

            </div>


            <hr>


            <h3>
                📋 Preparation Checklist
            </h3>

            <ul class="checklist">

                <li>
                    ☐ Learn important definitions
                </li>

                <li>
                    ☐ Revise important concepts
                </li>

                <li>
                    ☐ Practice short questions
                </li>

                <li>
                    ☐ Practice long questions
                </li>

                <li>
                    ☐ Practice MCQs
                </li>

                <li>
                    ☐ Revise difficult topics
                </li>

                <li>
                    ☐ Take a final test
                </li>

            </ul>


            <div class="development-note">

                <strong>
                    Development Mode:
                </strong>

                This topic is not currently
                in the built-in knowledge base.

            </div>

        </div>

    `;

}


// =========================================
// EXAMPLE BUTTONS
// =========================================

exampleButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        userInput.value =
            button.textContent.trim();


        characterCount.textContent =
            `${userInput.value.length} characters`;


        userInput.focus();

    });

});


// =========================================
// SECURITY FUNCTION
// =========================================

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent =
        text;

    return div.innerHTML;

}