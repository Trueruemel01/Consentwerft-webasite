// ConsentWerft — Newsletter-Anmeldung ohne Backend.
// Bis ein Newsletter-Anbieter angebunden ist, öffnet das Formular eine
// vorbereitete E-Mail an das Postfach. Adresse hier zentral ändern.

var NEWSLETTER_EMAIL = "kontakt@consentwerft.de";

document.querySelectorAll("[data-newsletter]").forEach(function (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var emailInput = form.querySelector('input[type="email"]');
    var status = form.parentElement.querySelector(".nl-status");
    var email = emailInput.value.trim();

    if (!email) return;

    var subject = encodeURIComponent("Newsletter-Anmeldung Werftpost");
    var body = encodeURIComponent(
      "Bitte in die Werftpost aufnehmen:\n\n" + email + "\n"
    );

    if (status) {
      status.textContent =
        "Dein E-Mail-Programm öffnet sich mit der fertigen Anmeldung. Wenn nichts passiert: schreib uns direkt an " +
        NEWSLETTER_EMAIL + ".";
    }

    window.location.href =
      "mailto:" + NEWSLETTER_EMAIL + "?subject=" + subject + "&body=" + body;
  });
});
