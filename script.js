// SAVORIA MENU - ORDER BUTTON FUNCTIONALITY

const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const itemName = button.getAttribute("data-item");

    alert(
      "Thank you for choosing SAVORIA!\n\n" +
        itemName +
        " has been selected.\n\n" +
        "Visit us to enjoy your meal!"
    );
  });
});



// =================================
// SAVORIA CONTACT FORM VALIDATION
// =================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Get form values
        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("message").value.trim();

        // Error message elements
        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const phoneError = document.getElementById("phoneError");
        const messageError = document.getElementById("messageError");

        const successMessage = document.getElementById("successMessage");

        // Clear previous errors
        nameError.textContent = "";
        emailError.textContent = "";
        phoneError.textContent = "";
        messageError.textContent = "";
        successMessage.textContent = "";

        let isValid = true;

        // Name validation
        if (name === "") {
            nameError.textContent = "Please enter your full name.";
            isValid = false;
        } else if (!/^[A-Za-z ]+$/.test(name)) {
            nameError.textContent = "Please enter a valid name.";
            isValid = false;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === "") {
            emailError.textContent = "Please enter your email address.";
            isValid = false;
        } else if (!emailPattern.test(email)) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        // Phone validation
        const phonePattern = /^(\+91[\s-]?)?[6-9]\d{9}$/;

        if (phone === "") {
            phoneError.textContent = "Please enter your phone number.";
            isValid = false;
        } else if (!phonePattern.test(phone)) {
            phoneError.textContent = "Enter a valid 10-digit Indian mobile number.";
            isValid = false;
        }

        // Message validation
        if (message === "") {
            messageError.textContent = "Please enter your message.";
            isValid = false;
        }

        // Successful submission
        if (isValid) {

            successMessage.textContent =
                "Thank you, " + name +
                "! Your message has been submitted successfully.";

            contactForm.reset();

        }

    });

}

