lucide.createIcons();
// =====================
// ELEMENTOS
// =====================
const passwordInput = document.getElementById("password");
const toggleButton = document.getElementById("toggleBtn");

const registerBtn = document.getElementById("registerBtn");
const loginBtn = document.getElementById("loginBtn");

const blackPanel = document.querySelector(".black-panel");
const logo = document.getElementById("logo_branco");

const loginForm = document.querySelector(".login-form");
const registerForm = document.querySelector(".register-form");

const registerPasswordInput = document.getElementById("register-password");
const registerToggleButton = document.getElementById("register-toggleBtn");

const registerConfirmPasswordInput = document.getElementById("register-confirm-password");
const registerFormElement = document.querySelector(".register-form");

const forgotForm = document.querySelector(".forgot-form");
const forgotBtn = document.getElementById("forgot-password-btn")
const backtoLogin = document.getElementById("back-to-login")


// =====================
// MOBILE
// =====================
function isMobile() {
    return window.innerWidth <= 768;
}

function updateLogo() {
    if (window.innerWidth <= 768) {
        logo.src = "/logos/Logo.svg";
    } else {
        logo.src = "/logos/Logo_branca.svg";
    }
}

window.addEventListener("resize", updateLogo);
updateLogo();
// =====================
// PASSWORD TOGGLE (LOGIN)
// =====================
toggleButton.addEventListener("click", () => {
    const icon = toggleButton.querySelector("[data-lucide]");
    const hidden = passwordInput.type === "password";

    passwordInput.type = hidden ? "text" : "password";
    icon.setAttribute("data-lucide", hidden ? "eye-closed" : "eye");

    lucide.createIcons();
});

// =====================
// PASSWORD TOGGLE (REGISTER)
// =====================
registerToggleButton.addEventListener("click", () => {
    const icon = registerToggleButton.querySelector("[data-lucide]");
    const hidden = registerPasswordInput.type === "password";

    registerPasswordInput.type = hidden ? "text" : "password";
    icon.setAttribute("data-lucide", hidden ? "eye-closed" : "eye");

    lucide.createIcons();
});

registerFormElement.addEventListener("submit", (e) => {
    e.preventDefault();

    const password = registerPasswordInput.value;
    const confirmPassword = registerConfirmPasswordInput.value;

    if (password !== confirmPassword) {
        registerConfirmPasswordInput.parentElement.classList.add("error");
        return;
    } else {
        registerConfirmPasswordInput.parentElement.classList.remove("error");
    }

    iniciarTransicao();

    if (isMobile()) {
        document
            .querySelector(".container")
            .classList.add("mobile-register");
        return;
    }

    setState("register");
});

const registerConfirmToggleButton = document.getElementById("register-confirm-toggleBtn");

registerConfirmToggleButton.addEventListener("click", () => {
    const icon = registerConfirmToggleButton.querySelector("[data-lucide]");
    const hidden = registerConfirmPasswordInput.type === "password";

    registerConfirmPasswordInput.type = hidden ? "text" : "password";
    icon.setAttribute("data-lucide", hidden ? "eye-closed" : "eye");

    lucide.createIcons();
});

// =====================
// STATE
// =====================
const state = {
    mode: "login"
};

const views = {
    login: {
        loginForm: true,
        registerForm: false,
        forgotForm: false,
        blackPanel: false
    },
    register: {
        loginForm: false,
        registerForm: true,
        blackPanel: true,
        forgotForm: false
    },

    forgot: {
    loginForm: false,
    registerForm: false,
    forgotForm: true,
    blackPanel: false
}
};


function setState(newMode) {
    if (state.mode === newMode) return;

    state.mode = newMode;
    render();
}

// =====================
// RENDER (SAFE + CONSISTENTE)
// =====================
function render() {
    const view = views[state.mode];

    // RESET SEM PERDER ANIMAÇÃO (somente estado visual base)
    loginForm?.classList.remove("active");
    registerForm?.classList.remove("active");
    forgotForm?.classList.remove("active")
    blackPanel?.classList.remove("active");
    logo?.classList.remove("active");

    // APLICA ESTADO
    if (view.loginForm) loginForm.classList.add("active");
    if (view.registerForm) registerForm.classList.add("active");
    if(view.forgotForm) forgotForm.classList.add("active")

    if (view.blackPanel) { blackPanel.classList.add("active");
    logo.classList.add("active");

    }
}

// =====================
// EVENTS (mantém animação antiga compatível)
// =====================

// LOGIN (mantém compatibilidade com animação antiga)
loginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    
    iniciarTransicao();

    if (isMobile()) {
        document
            .querySelector(".container")
            .classList.remove("mobile-register");

        return;
    }   
    setState("login");
});

// REGISTER (mobile + desktop compatível)
registerBtn.addEventListener("click", (e) => {
    e.preventDefault();

    iniciarTransicao();   

    if (isMobile()) {
        document
            .querySelector(".container")
            .classList.add("mobile-register")
        return;
    }
    setState("register");

});

forgotBtn.addEventListener("click", (e) => {
    e.preventDefault();
    setState("forgot");
});

backtoLogin.addEventListener("click", (e) => {
    e.preventDefault();
    setState("login");
});


// ESCONDER LOGO (MOBILE)
function iniciarTransicao() {
    const container = document.querySelector(".container");

    container.classList.add("transitioning");

    const formulario = container.classList.contains("mobile-register")
        ? registerForm
        : loginForm;

    formulario.addEventListener("transitionend", () => {
        container.classList.remove("transitioning");
    }, { once: true });
}

render();