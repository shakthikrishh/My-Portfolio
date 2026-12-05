
// Portfolio project folders

const projects = {
  "Video Editing": {
    description: "My video editing works and creative videos.",
    files: []
  },

  "Short Films": {
    description: "My short films and cinematic projects.",
    files: []
  },

  "Photo Editing": {
    description: "My photo editing and creative designs.",
    files: []
  },

  "Web Development": {
    description: "My website designs and development projects.",
    files: []
  }
};

// Open project folder

function openFolder(name) {
  const folder = projects[name];

  if (!folder) return;

  const content = document.getElementById("folderContent");
  const title = document.getElementById("folderTitle");
  const description = document.getElementById("folderDescription");

  title.textContent = name;
  description.textContent = folder.description;

  content.style.display = "block";

  content.scrollIntoView({
    behavior: "smooth"
  });
}

// Close project folder

function closeFolder() {
  document.getElementById("folderContent").style.display = "none";
}

// Welcome message

console.log("Welcome to Ilambarathi Portfolio!");


// Contact form - EmailJS configuration
// These three values must be filled from the EmailJS dashboard before sending works.
const EMAILJS_PUBLIC_KEY = "YOUR_EMAILJS_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_EMAILJS_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_EMAILJS_TEMPLATE_ID";

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const submitButton = document.getElementById("contactSubmit");
  const statusMessage = document.getElementById("contactStatus");
  const defaultButtonText = "Send Message";

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    statusMessage.textContent = "";
    statusMessage.className = "form-status";

    if (!contactForm.reportValidity()) return;

    if (
      EMAILJS_PUBLIC_KEY.startsWith("YOUR_") ||
      EMAILJS_SERVICE_ID.startsWith("YOUR_") ||
      EMAILJS_TEMPLATE_ID.startsWith("YOUR_") ||
      !window.emailjs
    ) {
      statusMessage.textContent = "The contact form is being configured. Please try again soon.";
      statusMessage.classList.add("error");
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    statusMessage.textContent = "Sending your message...";

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        contactForm,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      statusMessage.textContent = "Thank you! Your message has been sent successfully.";
      statusMessage.classList.add("success");
      contactForm.reset();
    } catch (error) {
      console.error("EmailJS contact form error:", error);
      statusMessage.textContent = "Sorry, your message could not be sent. Please try again or email me directly.";
      statusMessage.classList.add("error");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = defaultButtonText;
    }
  });
}
