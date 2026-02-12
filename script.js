/* ============================================
   SRKRians United — JavaScript
   Handles: Email sending, copy, toast, scroll
   animations, and mobile navigation.
   ============================================ */

// -----------------------------------------------
// 1. ALL RECIPIENT EMAIL ADDRESSES
//    Combined list of all officials and influencers
// -----------------------------------------------
const ALL_RECIPIENTS = [
  "grievanceaphermc@gmail.com",
  "chairman@aicte-india.org",
  "commissionerche@gmail.com",
  "indiaportal@gov.in",
  "narendramodi1234@gmail.com",
  "e-samadhan@ugc.gov.in",
  "pgrs-helpdesk@ap.gov.in",
  "team@hiteshchoudhary.com",
  "contact@dhruvrathee.com",
  "events@psdtalk.com",
  "contact@vrraja.com",
  "info@ayejude.com",
  "kranthiworld32@gmail.com",
];

document.getElementById("recipient_count").textContent = ALL_RECIPIENTS.length;

// -----------------------------------------------
// 2. DEFAULT EMAIL TEMPLATE
//    Stored so we can reset the form if needed.
// -----------------------------------------------
const DEFAULT_SUBJECT =
  "Request for Clarification and Intervention Regarding Retrospective Tuition Fee Collection Affecting 8000+ Students";

const DEFAULT_BODY = `Respected Sir/Madam,

I am writing to bring to your attention a serious concern affecting students of Sagi Rama Krishnam Raju Engineering College, Bhimavaram.

At the time of admission, the annual tuition fee for our batch was communicated as ₹77,000 per year, and students have already paid the full fee for the completed academic years as per the structure in force at that time.

Subsequently, G.O.Ms.No.118 dated 24-12-2025 fixed the annual tuition fee at ₹1,05,000 for the block period 2023–24 to 2025–26. While we understand that this is the approved fee, the college is now demanding additional payment for previous academic years that were already completed and fully paid.

This results in retrospective collection of ₹28,000 per past year, creating unexpected financial strain for many families.

We respectfully seek clarification on:

• Whether retrospective recovery of revised tuition fee for already completed and fully paid academic years is legally permissible
• Whether students admitted under a previously communicated fee structure are entitled to protection
• What formal grievance mechanism is available for affected students

We emphasize that our approach is peaceful, respectful, and lawful. We seek only transparency and proper clarification in implementation.

Thanking you.

Respectfully,
A Concerned Student
SRKR Engineering College`;

// -----------------------------------------------
// 3. SEND EMAIL TO ALL (via mailto)
//    Opens the user's default email client with
//    subject, body, and all recipients pre-filled.
// -----------------------------------------------
function sendEmailToAll() {
  const subject = document.getElementById("emailSubject").value.trim();
  const body = document.getElementById("emailBody").value.trim();

  // Combine all recipients
  const to = ALL_RECIPIENTS.join(",");

  // Build the mailto URL
  const mailtoURL =
    `mailto:${to}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;

  // Open the user's email client
  window.open(mailtoURL, "_blank");

  // Show success feedback
  showToast(
    `✅ Email client opened for all ${ALL_RECIPIENTS.length} recipients!`,
  );
}

// -----------------------------------------------
// 5. COPY EMAIL BODY TO CLIPBOARD
// -----------------------------------------------
function copyEmail() {
  const body = document.getElementById("emailBody").value;
  copyToClipboard(body, "📋 Email body copied to clipboard!");
}

// -----------------------------------------------
// 6. COPY SUBJECT TO CLIPBOARD
// -----------------------------------------------
function copySubject() {
  const subject = document.getElementById("emailSubject").value;
  copyToClipboard(subject, "📋 Subject copied to clipboard!");
}

// -----------------------------------------------
// 7. GENERIC CLIPBOARD HELPER
//    Uses the modern Clipboard API with a fallback.
// -----------------------------------------------
function copyToClipboard(text, successMsg) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast(successMsg))
      .catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

/**
 * Fallback copy method for older browsers or
 * insecure contexts (e.g. HTTP).
 */
function fallbackCopy(text, successMsg) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand("copy");
    showToast(successMsg);
  } catch {
    showToast("❌ Copy failed. Please copy manually.", "error");
  }

  document.body.removeChild(textarea);
}

// -----------------------------------------------
// 6. RESET FORM TO DEFAULTS
// -----------------------------------------------
function resetForm() {
  document.getElementById("emailSubject").value = DEFAULT_SUBJECT;
  document.getElementById("emailBody").value = DEFAULT_BODY;

  showToast("🔄 Form reset to default template.");
}

// -----------------------------------------------
// 9. TOAST NOTIFICATION
//    Shows a small message at the bottom of the
//    screen and auto-hides after 3 seconds.
// -----------------------------------------------
let toastTimer = null;

function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  toast.textContent = message;

  // Optional: style differently for errors
  toast.style.background = type === "error" ? "#ef4444" : "#1e293b";

  // Show
  toast.classList.add("show");

  // Clear previous timer if still active
  if (toastTimer) clearTimeout(toastTimer);

  // Hide after 3s
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// -----------------------------------------------
// 10. NAVBAR — Scroll shadow & active link
// -----------------------------------------------
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  // Add shadow when scrolled
  if (window.scrollY > 10) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// -----------------------------------------------
// 11. MOBILE HAMBURGER MENU TOGGLE
// -----------------------------------------------
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// -----------------------------------------------
// 12. SCROLL-TRIGGERED ANIMATIONS
//     Uses IntersectionObserver to add .visible
//     class when elements scroll into view.
// -----------------------------------------------
const observerOptions = {
  threshold: 0.15, // trigger when 15% visible
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target); // animate only once
    }
  });
}, observerOptions);

// Observe all elements marked for animation
document.querySelectorAll(".animate-on-scroll").forEach((el) => {
  observer.observe(el);
});
