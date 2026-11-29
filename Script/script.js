$(document).ready(function () {
    const input = $("#userName");
    const error = $("#nameError");
    const message = $("#welcomeMessage");
    const appButtons = $(".app-button");

    function lockApps() {
        appButtons.addClass("locked");
    }

    function unlockApps() {
        appButtons.removeClass("locked");
    }

    function showError(text) {
        error.text(text);
        message.text("");
        input.addClass("is-invalid").trigger("focus");
    }

    function clearState() {
        error.text("");
        message.text("");
        input.removeClass("is-invalid");
    }
    lockApps();

    $("#welcomeForm").on("submit", function (event) {
        event.preventDefault();

        const name = input.val().trim().replace(/\s+/g, " ");

        if (name === "") {
            lockApps();
            showError("Поле не може бути порожнім.");
            return;
        }

        if (name.length < 2 || name.length > 30) {
            lockApps();
            showError("Ім’я має містити від 2 до 30 символів.");
            return;
        }

        clearState();
        input.val(name);
        message.text("Вітаємо, " + name + "! Обирай застосунок.");
        unlockApps();
    });

    input.on("input", function () {
        clearState();
        lockApps();
    });

    appButtons.on("click", function (event) {
        if ($(this).hasClass("locked")) {
            event.preventDefault();
            showError("Спочатку введи ім’я та натисни «Підтвердити».");
        }
    });

    $("#appCarousel").on("slid.bs.carousel", function (event) {
        const total = $("#appCarousel .carousel-item").length;
        const current = event.to + 1;
        const all = total;
        $("#slideCounter").text(current + " / " + all);

        $(".carousel-navigation .carousel-indicators [data-bs-target]")
            .removeClass("active").eq(event.to).addClass("active");
    });
});