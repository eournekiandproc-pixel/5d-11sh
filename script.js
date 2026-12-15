
// ==========================================
// 5-րդ դասարան - ԹԳՀԳ
// Ինտերակտիվ ամփոփիչ աշխատանք
// ==========================================

const questions = [
    // ԹԵՄԱ 1. ԷԼԵԿՏՐՈՆԱՅԻՆ ԱՊԱՀՈՎՈՒԹՅՈՒՆ

    {
        topic: "security",
        question: "Ի՞նչ է տեղեկատվությունը։",
        options: [
            "Միայն համակարգչում պահվող նկարները",
            "Մարդուն շրջապատող աշխարհի մասին տեղեկությունները",
            "Միայն թվերը և հաշվարկները"
        ],
        answer: 1
    },
    {
        topic: "security",
        question: "Ո՞րն է տեղեկատվության ստացման եղանակ։",
        options: [
            "Դիտել, լսել, կարդալ",
            "Միայն խաղալ համակարգչով",
            "Միայն նկարել"
        ],
        answer: 0
    },
    {
        topic: "security",
        question: "Ո՞րն է կարգավորված տվյալների աղբյուրի օրինակ։",
        options: [
            "Պատահական զրույց",
            "Էլեկտրոնային աղյուսակ",
            "Փողոցում լսված խոսակցություն"
        ],
        answer: 1
    },
    {
        topic: "security",
        question: "Որտե՞ղ կարելի է պահպանել թվային տվյալները։",
        options: [
            "Միայն թղթի վրա",
            "Համակարգչում, հիշողության կրիչում կամ ամպային պահոցում",
            "Միայն գրատախտակին"
        ],
        answer: 1
    },
    {
        topic: "security",
        question: "Ինչպե՞ս կարելի է տարբերել կեղծ տեղեկատվությունը ճշմարիտից։",
        options: [
            "Հավատալ ցանկացած հաղորդագրության",
            "Անմիջապես տարածել լուրը",
            "Ստուգել տեղեկության աղբյուրը և համեմատել այլ վստահելի աղբյուրների հետ"
        ],
        answer: 2
    },

    // ԹԵՄԱ 2. ԱՇԽԱՏՈՒՄ ԵՆՔ ԹՎԱՅԻՆ ԳՈՐԾԻՔՆԵՐՈՎ

    {
        topic: "tools",
        question: "Ո՞ր ծրագիրն է նախատեսված տեքստային փաստաթղթեր ստեղծելու համար։",
        options: [
            "Microsoft Word",
            "Calculator",
            "Paint"
        ],
        answer: 0
    },
    {
        topic: "tools",
        question: "Ինչպե՞ս կարելի է տեքստային փաստաթղթում տեղադրել նկար։",
        options: [
            "Delete հրամանի միջոցով",
            "Insert → Pictures հրամանով",
            "Save հրամանի միջոցով"
        ],
        answer: 1
    },
    {
        topic: "tools",
        question: "Ի՞նչ նպատակով են օգտագործվում աղյուսակները։",
        options: [
            "Տվյալները համակարգված ներկայացնելու և հաշվարկներ կատարելու համար",
            "Միայն նկարներ պահպանելու համար",
            "Համակարգիչն անջատելու համար"
        ],
        answer: 0
    },
    {
        topic: "tools",
        question: "Ի՞նչ է սահիկաշարը։",
        options: [
            "Միայն մեկ նկար պարունակող ֆայլ",
            "Մի քանի սահիկներից կազմված ներկայացում",
            "Տեքստային խմբագրիչի գործիք"
        ],
        answer: 1
    },
    {
        topic: "tools",
        question: "Ի՞նչ է համաժամանակյա առցանց համագործակցությունը։",
        options: [
            "Երբ սովորողները նույն ժամանակ աշխատում են ընդհանուր թվային փաստաթղթի վրա",
            "Երբ յուրաքանչյուրը աշխատում է առանց համացանցի",
            "Երբ աշխատանքը ջնջվում է"
        ],
        answer: 0
    }
];

// Հարցերի ցուցադրում

function renderQuestions() {
    const securityContainer = document.getElementById("securityQuestions");
    const toolsContainer = document.getElementById("toolsQuestions");

    securityContainer.innerHTML = "";
    toolsContainer.innerHTML = "";

    questions.forEach((q, index) => {
        const card = document.createElement("div");
        card.className = "question-card";

        let optionsHTML = "";

        q.options.forEach((option, optionIndex) => {
            optionsHTML += `
                <label class="option">
                    <input
                        type="radio"
                        name="question${index}"
                        value="${optionIndex}"
                    >
                    <span>${option}</span>
                </label>
            `;
        });

        card.innerHTML = `
            <h3>
                <span class="question-number">${index + 1}.</span>
                ${q.question}
            </h3>
            ${optionsHTML}
        `;

        if (q.topic === "security") {
            securityContainer.appendChild(card);
        } else {
            toolsContainer.appendChild(card);
        }
    });

    document.querySelectorAll('#quizForm input[type="radio"]')
        .forEach(input => {
            input.addEventListener("change", updateProgress);
        });
}

// Առաջընթացի ցուցադրում

function updateProgress() {
    const answered = questions.filter((q, index) => {
        return document.querySelector(
            `input[name="question${index}"]:checked`
        );
    }).length;

    document.getElementById("progressText").textContent =
        `${answered} / ${questions.length}`;

    document.getElementById("progressBar").style.width =
        `${answered / questions.length * 100}%`;
}

// Գործնական առաջադրանքների արդյունքներ

const practicalTasks = {
    password: false,
    source: false,
    safety: false,
    pages: false,
    cooperation: false
};

function showFeedback(id, message, success) {
    const element = document.getElementById(id);

    element.textContent = message;
    element.className = success
        ? "feedback success"
        : "feedback error";
}

// 1. Ապահով գաղտնաբառ

function checkPassword() {
    const password = document.getElementById("passwordInput").value;

    const strongPassword =
        password.length >= 8 &&
        /[A-ZԱ-Ֆ]/.test(password) &&
        /[a-zա-ֆ]/.test(password) &&
        /[0-9]/.test(password) &&
        /[^A-Za-zԱ-Ֆա-ֆ0-9]/.test(password);

    if (strongPassword) {
        practicalTasks.password = true;

        showFeedback(
            "passwordFeedback",
            "✓ Գերազանց։ Գաղտնաբառը համապատասխանում է պահանջներին։",
            true
        );
    } else {
        practicalTasks.password = false;

        showFeedback(
            "passwordFeedback",
            "✗ Գաղտնաբառը պետք է ունենա առնվազն 8 նիշ, մեծատառ, փոքրատառ, թիվ և հատուկ նշան։",
            false
        );
    }
}

// 2. Տվյալների աղբյուրներ

function checkSource() {
    const value = document.getElementById("sourceTask").value;

    if (value === "table") {
        practicalTasks.source = true;

        showFeedback(
            "sourceFeedback",
            "✓ Ճիշտ է։ Էլեկտրոնային աղյուսակում տվյալները ներկայացված են կարգավորված ձևով։",
            true
        );
    } else {
        practicalTasks.source = false;

        showFeedback(
            "sourceFeedback",
            "✗ Փորձիր կրկին։ Մտածիր, թե որտեղ են տվյալները ներկայացված տողերով և սյունակներով։",
            false
        );
    }
}

// 3. Անձնական տվյալների պաշտպանություն

function checkSafety() {
    const value = document.getElementById("safetyTask").value;

    if (value === "ignore") {
        practicalTasks.safety = true;

        showFeedback(
            "safetyFeedback",
            "✓ Ճիշտ է։ Անձնական տվյալները պետք է պաշտպանել։",
            true
        );
    } else {
        practicalTasks.safety = false;

        showFeedback(
            "safetyFeedback",
            "✗ Անվտանգության կանոնները պահանջում են չտրամադրել անձնական տվյալները անծանոթներին։",
            false
        );
    }
}

// 4. Աղյուսակ և հաշվարկ

function calculatePages() {
    const a = document.getElementById("page1").value;
    const b = document.getElementById("page2").value;
    const c = document.getElementById("page3").value;

    if (a === "" || b === "" || c === "" ||
        !Number.isFinite(Number(a)) ||
        !Number.isFinite(Number(b)) ||
        !Number.isFinite(Number(c)) ||
        Number(a) < 0 || Number(b) < 0 || Number(c) < 0) {

        practicalTasks.pages = false;

        showFeedback(
            "pagesFeedback",
            "✗ Լրացրու բոլոր երեք բջիջները ոչ բացասական թվերով։",
            false
        );

        return;
    }

    const total = Number(a) + Number(b) + Number(c);

    practicalTasks.pages = true;

    showFeedback(
        "pagesFeedback",
        `✓ Հաշվարկը կատարված է։ Ընդամենը՝ ${total} էջ։`,
        true
    );
}

// 5. Առցանց համագործակցություն

function checkCooperation() {
    const selected = Array.from(
        document.querySelectorAll(
            'input[name="cooperation"]:checked'
        )
    ).map(input => input.value);

    const correct = ["respect", "comment", "share"];

    const isCorrect =
        selected.length === correct.length &&
        correct.every(item => selected.includes(item));

    practicalTasks.cooperation = isCorrect;

    if (isCorrect) {
        showFeedback(
            "cooperationFeedback",
            "✓ Գերազանց։ Դու գիտես առցանց համագործակցության կանոնները։",
            true
        );
    } else {
        showFeedback(
            "cooperationFeedback",
            "✗ Ընտրիր հարգանքը, օգտակար մեկնաբանությունները և գաղափարների փոխանակումը։",
            false
        );
    }
}

// Գնահատում

function finishQuiz() {
    if (finished) return;

    clearInterval(timerInterval);

    let score = 0;

    questions.forEach((q, index) => {
        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        if (selected && Number(selected.value) === q.answer) {
            score++;
        }
    });

    const practicalScore = Object.values(practicalTasks)
        .filter(Boolean).length;

    const name = document.getElementById("studentName").value.trim();
    const studentClass = document.getElementById("studentClass").value.trim();
    const date = document.getElementById("studentDate").value;

    document.getElementById("resultStudent").textContent =
        `Սովորող՝ ${name || "Նշված չէ"} | Դասարան՝ ${studentClass || "Նշված չէ"} | Ամսաթիվ՝ ${date || "Նշված չէ"}`;

    document.getElementById("finalScore").textContent =
        `${score} / 10`;

    document.getElementById("practicalResult").textContent =
        `Գործնական առաջադրանքներ՝ ${practicalScore} / 5 ճիշտ կատարված։`;

    let message = "";

    if (score >= 9) {
        message = "Գերազանց արդյունք։ Ապրե՛ս։ 🌟";
    } else if (score >= 7) {
        message = "Շատ լավ արդյունք։ Շարունակի՛ր կատարելագործվել։ 👏";
    } else if (score >= 5) {
        message = "Բավարար արդյունք։ Կրկնի՛ր թեմաները։ 📚";
    } else {
        message = "Անհրաժեշտ է ևս մեկ անգամ ուսումնասիրել թեմաները։ 💪";
    }

    document.getElementById("resultMessage").textContent = message;

    document.getElementById("resultSection").classList.remove("hidden");

    document.getElementById("finishBtn").disabled = true;
    document.getElementById("finishBtn").textContent = "Աշխատանքն ավարտված է";

    finished = true;

    document.getElementById("resultSection").scrollIntoView({
        behavior: "smooth"
    });
}

// Ժամանակաչափ

let timeLeft = 45 * 60;
let finished = false;
let timerInterval;

function startTimer() {
    timerInterval = setInterval(() => {
        if (finished) return;

        timeLeft--;

        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        document.getElementById("timer").textContent =
            `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            finishQuiz();
            alert("Ժամանակն ավարտվեց։ Աշխատանքը գնահատված է։");
        }

        if (timeLeft <= 300) {
            document.getElementById("timer").style.color = "#dc2525";
        }

    }, 1000);
}

// Կրկին սկսել

function restartQuiz() {
    location.reload();
}

// Սկսել աշխատանքը

document.addEventListener("DOMContentLoaded", () => {
    renderQuestions();

    const today = new Date();
    const localDate = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    document.getElementById("studentDate").value = localDate;

    startTimer();
});
// Ամբողջ աշխատանքի տպագրություն

function printFullWork() {

    if (!finished) {
        alert("Նախ ավարտիր աշխատանքը և ստացիր գնահատականը։");
        return;
    }

    const name =
        document.getElementById("studentName").value || "Նշված չէ";

    const studentClass =
        document.getElementById("studentClass").value || "Նշված չէ";

    const date =
        document.getElementById("studentDate").value || "Նշված չէ";

    let html = `
        <div class="print-document">
            <h1>ԱՄՓՈՓԻՉ ԱՇԽԱՏԱՆՔ</h1>
            <h2>ԹԳՀԳ | 5-րդ դասարան</h2>

            <p><b>Սովորող՝</b> ${escapeHTML(name)}</p>
            <p><b>Դասարան՝</b> ${escapeHTML(studentClass)}</p>
            <p><b>Ամսաթիվ՝</b> ${escapeHTML(date)}</p>

            <hr>

            <h2>ԹԵՄԱ 1. ԷԼԵԿՏՐՈՆԱՅԻՆ ԱՊԱՀՈՎՈՒԹՅՈՒՆ</h2>
    `;

    questions.forEach((q, index) => {

        if (index === 5) {
            html += `
                <h2>ԹԵՄԱ 2. ԱՇԽԱՏՈՒՄ ԵՆՔ ԹՎԱՅԻՆ ԳՈՐԾԻՔՆԵՐՈՎ</h2>
            `;
        }

        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        const selectedIndex = selected
            ? Number(selected.value)
            : -1;

        html += `
            <div class="print-question">
                <h3>${index + 1}. ${escapeHTML(q.question)}</h3>
        `;

        q.options.forEach((option, optionIndex) => {

            let status = "";

            if (optionIndex === q.answer) {
                status = " ✓ ՃԻՇՏ ՊԱՏԱՍԽԱՆ";
            }

            if (optionIndex === selectedIndex) {
                status += " — ՍՈՎՈՐՈՂԻ ԸՆՏՐՈՒԹՅՈՒՆ";
            }

            html += `
                <p>
                    ${optionIndex + 1}. ${escapeHTML(option)}
                    <b>${status}</b>
                </p>
            `;
        });

        if (selectedIndex === -1) {
            html += `<p><b>Սովորողի պատասխան՝</b> Չի պատասխանել</p>`;
        }

        html += `</div>`;
    });

    html += `
        <hr>
        <h2>ԳՈՐԾՆԱԿԱՆ ԱՌԱՋԱԴՐԱՆՔՆԵՐ</h2>
    `;

    const practicalResults = [
        {
            title: "1. Ապահով գաղտնաբառ",
            result: practicalTasks.password,
            answer: document.getElementById("passwordInput").value
        },
        {
            title: "2. Տվյալների աղբյուրներ",
            result: practicalTasks.source,
            answer: document.getElementById("sourceTask").selectedOptions[0].text
        },
        {
            title: "3. Անձնական տվյալների պաշտպանություն",
            result: practicalTasks.safety,
            answer: document.getElementById("safetyTask").selectedOptions[0].text
        },
        {
            title: "4. Հաշվողական աղյուսակ",
            result: practicalTasks.pages,
            answer:
                `Երկուշաբթի՝ ${document.getElementById("page1").value || "—"},
                Երեքշաբթի՝ ${document.getElementById("page2").value || "—"},
                Չորեքշաբթի՝ ${document.getElementById("page3").value || "—"}`
        },
        {
            title: "5. Առցանց համագործակցություն",
            result: practicalTasks.cooperation,
            answer: Array.from(
                document.querySelectorAll('input[name="cooperation"]:checked')
            ).map(el => el.parentElement.textContent.trim()).join(", ") || "Չի ընտրվել"
        }
    ];

    practicalResults.forEach(task => {
        html += `
            <div class="print-question">
                <h3>${task.title}</h3>
                <p><b>Սովորողի պատասխան՝</b> ${escapeHTML(task.answer)}</p>
                <p><b>Արդյունք՝</b>
                    ${task.result ? "Ճիշտ է ✓" : "Սխալ է կամ չի կատարվել ✗"}
                </p>
            </div>
        `;
    });

    const score = questions.filter((q, index) => {
        const selected = document.querySelector(
            `input[name="question${index}"]:checked`
        );

        return selected && Number(selected.value) === q.answer;
    }).length;

    const practicalScore = Object.values(practicalTasks)
        .filter(Boolean).length;

    html += `
        <hr>
        <h2>ՎԵՐՋՆԱԿԱՆ ԱՐԴՅՈՒՆՔ</h2>
        <p><b>Թեստային միավոր՝</b> ${score} / 10</p>
        <p><b>Գործնական առաջադրանքներ՝</b> ${practicalScore} / 5</p>
        <p><b>Ուսուցչի նշումներ՝</b> __________________________</p>
        <p><b>Ուսուցչի ստորագրություն՝</b> ____________________</p>
    </div>
    `;

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Թույլատրիր բացվող պատուհանները (Pop-ups), ապա փորձիր կրկին։");
        return;
    }

    printWindow.document.write(`
        <!DOCTYPE html>
        <html lang="hy">
        <head>
            <meta charset="UTF-8">
            <title>Ամփոփիչ աշխատանք</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    color: #222;
                    line-height: 1.6;
                    padding: 25px;
                }

                h1, h2 {
                    text-align: center;
                }

                h1 {
                    font-size: 23px;
                }

                h2 {
                    font-size: 18px;
                    margin-top: 25px;
                }

                .print-question {
                    border: 1px solid #bbb;
                    padding: 12px;
                    margin: 12px 0;
                    page-break-inside: avoid;
                }

                .print-question h3 {
                    font-size: 15px;
                }

                .print-question p {
                    font-size: 13px;
                    margin: 5px 0;
                }

                hr {
                    margin: 20px 0;
                }

                @page {
                    size: A4;
                    margin: 15mm;
                }
            </style>
        </head>
        <body>
            ${html}
            <script>
                window.onload = function() {
                    window.print();
                };
            <\/script>
        </body>
        </html>
    `);

    printWindow.document.close();
}

// HTML-ում մուտքագրված տեքստի անվտանգ ցուցադրում

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}