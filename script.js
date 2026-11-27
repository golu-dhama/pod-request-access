/* =========================================
   01. SELECT DOM ELEMENTS
   ========================================= */

const form = document.querySelector("form");
const emailInput = document.querySelector("#email-input");
const errorMessage = document.querySelector("#email-error");
const formStatus = document.querySelector(".form-status");


/* =========================================
   02. FORM VALIDATION
   ========================================= */

form.noValidate = true;

form.addEventListener("submit", function (event) {
    event.preventDefault();
    formStatus.textContent = "";

    if (emailInput.value.trim() === "") {
        showError("Oops! Please add your email");
        return;
    }

    if (!emailInput.validity.valid) {
        showError("Oops! Please check your email");
        return;
    }

    clearError();
    formStatus.textContent =
        "Email format is valid. No request was sent (demo only).";
});


/* =========================================
   03. ERROR HANDLING
   ========================================= */

function showError(message) {
    emailInput.setAttribute("aria-invalid", "true");
    errorMessage.textContent = message;
}

function clearError() {
    errorMessage.textContent = "";
    emailInput.setAttribute("aria-invalid", "false");
}


/* =========================================
   04. CLEAR FEEDBACK WHEN USER TYPES
   ========================================= */

emailInput.addEventListener("input", function () {
    clearError();
    formStatus.textContent = "";
});
