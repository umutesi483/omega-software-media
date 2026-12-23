
function showMessage() {
    alert("Welcome to Omega Software Media! your wish is our command.");
}

// SERVICES CLICK FUNCTIONALITY

const serviceButtons = document.querySelectorAll(".service-toggle");

serviceButtons.forEach(button => {
    button.addEventListener("click", () => {

        const currentCard = button.parentElement;

        // Close other services
        document.querySelectorAll(".service-card").forEach(card => {
            if (card !== currentCard) {
                card.classList.remove("active");
                card.querySelector(".service-toggle").textContent =
                    card.querySelector(".service-toggle").textContent.replace(" −", " +");
            }
        });

        // Open or close selected service
        currentCard.classList.toggle("active");

        if (currentCard.classList.contains("active")) {
            button.textContent = button.textContent.replace(" +", " −");
        } else {
            button.textContent = button.textContent.replace(" −", " +");
        }

    });
});
// WHATSAPP CONTACT FORM

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customer-name").value;
    const email = document.getElementById("customer-email").value;
    const subject = document.getElementById("customer-subject").value;
    const message = document.getElementById("customer-message").value;
    const phone = document.getElementById("whatsapp-number").value;

    const whatsappMessage =
        "Hello Omega Software Media!\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Subject: " + subject + "\n" +
        "Message: " + message;

    const whatsappURL =
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");

});