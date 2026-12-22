
// NEXORA AI - MAIN JAVASCRIPT

// 1. MONTHLY / YEARLY BILLING

const billingToggle = document.getElementById("billingToggle");

const amounts = document.querySelectorAll(".amount");
const periods = document.querySelectorAll(".period");
const billingNotes = document.querySelectorAll(".billing-note");

const monthlyLabel = document.getElementById("monthlyLabel");
const yearlyLabel = document.getElementById("yearlyLabel");
// Make Monthly and Yearly labels clickable

yearlyLabel.addEventListener("click", function () {
    billingToggle.checked = true;
    billingToggle.dispatchEvent(new Event("change"));
});

monthlyLabel.addEventListener("click", function () {
    billingToggle.checked = false;
    billingToggle.dispatchEvent(new Event("change"));
});
billingToggle.addEventListener("change", function () {

    const yearly = billingToggle.checked;

    amounts.forEach((amount, index) => {

        if (yearly) {
            amount.textContent = Number(amount.dataset.yearly).toLocaleString("en-IN");
            periods[index].textContent = "/year";
            billingNotes[index].textContent = "Billed annually · Save 20%";
        } else {
            amount.textContent = Number(amount.dataset.monthly).toLocaleString("en-IN");
            periods[index].textContent = "/month";
            billingNotes[index].textContent = "Billed monthly";
        }

    });

    monthlyLabel.classList.toggle("active-label", !yearly);
    yearlyLabel.classList.toggle("active-label", yearly);

});


// 2. PLAN BUTTON POPUP

const planButtons = document.querySelectorAll(".plan-btn[data-plan]");

const planModal = document.getElementById("planModal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");

planButtons.forEach(button => {

    button.addEventListener("click", function () {

        const plan = button.dataset.plan;
        const billing = billingToggle.checked ? "Yearly" : "Monthly";

        modalTitle.textContent = "Welcome to " + plan + "!";
        modalMessage.textContent =
            "You've selected the " + plan +
            " plan with " + billing +
            " billing. This is a demo project. No payment has been made.";

        planModal.classList.add("show");

    });

});


// 3. CLOSE POPUP

const closeModal = document.getElementById("closeModal");
const modalOk = document.getElementById("modalOk");

function hideModal() {
    planModal.classList.remove("show");
}

closeModal.addEventListener("click", hideModal);
modalOk.addEventListener("click", hideModal);

planModal.addEventListener("click", function (event) {
    if (event.target === planModal) {
        hideModal();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        hideModal();
    }
});


// 4. AI ASSISTANT - NEXA

const assistantMessage = document.getElementById("assistantMessage");

const assistantAnswers = {

    student:
        "Hey student! 🎓 The Starter plan is a great beginning. If you need advanced AI tools and unlimited projects, try Professional!",

    business:
        "Amazing! 💼 Premium is a great choice for growing businesses with unlimited tools, large storage and priority support.",

    team:
        "Great choice! 👥 Premium includes team collaboration, advanced insights and 200GB cloud storage. Let's grow together!"

};

document.querySelectorAll(".question-btn").forEach(button => {

    button.addEventListener("click", function () {

        const question = button.dataset.question;

        assistantMessage.textContent = assistantAnswers[question];

    });

});


// 5. LIGHT / DARK THEME

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeBtn.textContent = isLight ? "🌙" : "☀️";

});


// 6. NAVIGATION ACTIVE SMOOTH SCROLL

document.querySelectorAll(".navbar nav a").forEach(link => {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(link.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});

console.log("🚀 NEXORA AI loaded successfully!");
