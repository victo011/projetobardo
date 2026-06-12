// ================= SIDEBAR =================

document.addEventListener("DOMContentLoaded", () => {

    const sidebar = document.querySelector(".sidebar");
    const menuButton = document.querySelector(".mobile-menu");

    if (!sidebar || !menuButton) return;

    const dropdowns =
    document.querySelectorAll(".sidebar-dropdown");

    // ================= FUNÇÃO FECHAR =================

    function closeSidebar() {

        sidebar.classList.remove("active");
        menuButton.classList.remove("active");

        dropdowns.forEach(dropdown => {
            dropdown.classList.remove("open");
        });

    }

    // ================= MENU HAMBÚRGUER =================

    menuButton.addEventListener("click", (e) => {

        e.stopPropagation();

        const isOpen =
        sidebar.classList.contains("active");

        if (isOpen) {

            closeSidebar();

        } else {

            sidebar.classList.add("active");
            menuButton.classList.add("active");

        }

    });

    // ================= DROPDOWNS =================

    dropdowns.forEach(dropdown => {

        const button =
        dropdown.querySelector(".dropdown-btn");

        if (!button) return;

        button.addEventListener("click", () => {

            if (!sidebar.classList.contains("active"))
                return;

            dropdown.classList.toggle("open");

        });

    });

    // ================= FECHAR CLICANDO FORA =================

    document.addEventListener("click", (e) => {

        const clickedSidebar =
        sidebar.contains(e.target);

        const clickedButton =
        menuButton.contains(e.target);

        if (
            !clickedSidebar &&
            !clickedButton &&
            sidebar.classList.contains("active")
        ) {

            closeSidebar();

        }

    });

});
// ================= CALENDÁRIO =================

document.addEventListener("DOMContentLoaded", () => {

    lucide.createIcons();

    const daysContainer = document.querySelector(".days");
    const monthYear = document.querySelector(".month-year");

    const prevBtn = document.querySelector(".button-left");
    const nextBtn = document.querySelector(".button-right");

    const dayNumber = document.querySelector(".day-number");
    const dayName = document.querySelector(".day-name");

    let date = new Date();

    function renderCalendar() {
        const year = date.getFullYear();
        const month = date.getMonth();

        const firstDay = new Date(year, month, 1).getDay();
        const lastDate = new Date(year, month + 1, 0).getDate();
        const prevLastDate = new Date(year, month, 0).getDate();

        const months = [
            "Janeiro","Fevereiro","Março","Abril","Maio","Junho",
            "Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"
        ];

        const daysOfWeek = [
            "Domingo","Segunda-feira","Terça-feira",
            "Quarta-feira","Quinta-feira","Sexta-feira","Sábado"
        ];

        monthYear.innerText = `${months[month]} ${year}`;

        const today = new Date();

        // 👉 dia exibido no painel esquerdo
        const selectedDate = new Date(year, month, today.getDate());

        dayNumber.innerText = selectedDate.getDate();
        dayName.innerText = daysOfWeek[selectedDate.getDay()];

        daysContainer.innerHTML = "";

        // dias do mês anterior
        for (let i = firstDay; i > 0; i--) {
            const day = document.createElement("div");
            day.classList.add("other-month");
            day.innerText = prevLastDate - i + 1;
            daysContainer.appendChild(day);
        }

        // dias do mês atual
        for (let i = 1; i <= lastDate; i++) {
            const day = document.createElement("div");
            day.innerText = i;

            if (
                i === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear()
            ) {
                day.classList.add("today");
            }

            daysContainer.appendChild(day);
        }

        // dias do próximo mês
        const totalCells = firstDay + lastDate;
        const nextDays = 7 - (totalCells % 7);

        if (nextDays < 7) {
            for (let i = 1; i <= nextDays; i++) {
                const day = document.createElement("div");
                day.classList.add("other-month");
                day.innerText = i;
                daysContainer.appendChild(day);
            }
        }
    }

    // botões
    prevBtn.addEventListener("click", () => {
        date.setMonth(date.getMonth() - 1);
        renderCalendar();
    });

    nextBtn.addEventListener("click", () => {
        date.setMonth(date.getMonth() + 1);
        renderCalendar();
    });

    renderCalendar();
});