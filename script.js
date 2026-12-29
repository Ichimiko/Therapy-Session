
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

// Close menu after clicking a navigation link
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Automatically update copyright year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Automatically select a service when clicked
document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const serviceSelect = document.getElementById("service");
    const requested = link.dataset.service;

    const matchingOption = [...serviceSelect.options].find(
      option => option.text === requested
    );

    if (matchingOption) {
      serviceSelect.value = matchingOption.value;
    }
  });
});

// Formspree inquiry submission
const form = document.getElementById("bookingForm");
const message = document.getElementById("formMessage");
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  message.classList.remove("error");
  message.textContent = "";

  if (!form.reportValidity()) return;

  const originalButtonText = submitButton.innerHTML;

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  try {
    const response = await fetch(
      "https://formspree.io/f/xdezbjya",
      {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json"
        }
      }
    );

    if (response.ok) {
      form.reset();

      message.textContent =
        "Thank you! Your inquiry has been sent successfully. We will follow up using your email address.";
    } else {
      let errorMessage =
        "We couldn't send your inquiry. Please try again.";

      try {
        const result = await response.json();

        if (result.errors?.length) {
          errorMessage = result.errors
            .map(item => item.message)
            .join(" ");
        }
      } catch (_) {}

      message.textContent = errorMessage;
      message.classList.add("error");
    }

  } catch (error) {
    message.textContent =
      "Network error. Please check your internet connection and try again.";

    message.classList.add("error");

  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = originalButtonText;
  }
});
