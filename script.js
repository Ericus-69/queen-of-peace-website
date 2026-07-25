// --- MOBILE NAVIGATION MENU TOGGLE ---
const hamburger = document.getElementById("hamburgerBtn");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-menu a");

if (hamburger && navMenu) {
    // Toggle active class when clicking hamburger
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // Close mobile menu automatically when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("admissionForm");
    const successBanner = document.getElementById("successBanner");

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent page reload

        let isValid = true;

        // Form Fields
        const studentName = document.getElementById("studentName");
        const gradeLevel = document.getElementById("gradeLevel");
        const parentName = document.getElementById("parentName");
        const email = document.getElementById("email");
        const phone = document.getElementById("phone");

        // Simple validation checks
        if (studentName.value.trim() === "") {
            showError("studentNameError", studentName);
            isValid = false;
        } else {
            hideError("studentNameError", studentName);
        }

        if (gradeLevel.value === "") {
            showError("gradeError", gradeLevel);
            isValid = false;
        } else {
            hideError("gradeError", gradeLevel);
        }

        if (parentName.value.trim() === "") {
            showError("parentNameError", parentName);
            isValid = false;
        } else {
            hideError("parentNameError", parentName);
        }

        if (email.value.trim() === "" || !email.value.includes("@")) {
            showError("emailError", email);
            isValid = false;
        } else {
            hideError("emailError", email);
        }

        if (phone.value.trim() === "") {
            showError("phoneError", phone);
            isValid = false;
        } else {
            hideError("phoneError", phone);
        }

        // If form is valid, show success banner
        if (isValid) {
            successBanner.style.display = "block";
            form.reset(); // Clear form fields
            
            // Scroll smoothly to success banner
            successBanner.scrollIntoView({ behavior: 'smooth' });
        }

// --- FAQ ACCORDION LOGIC WITH ICON SWAP ---
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
        const faqItem = question.parentElement;
        const faqAnswer = faqItem.querySelector(".faq-answer");
        const faqIcon = question.querySelector(".faq-icon");

        // Close all other open FAQ items and reset their icons
        document.querySelectorAll(".faq-item").forEach(item => {
            if (item !== faqItem) {
                item.classList.remove("active");
                const otherAnswer = item.querySelector(".faq-answer");
                const otherIcon = item.querySelector(".faq-icon");
                if (otherAnswer) otherAnswer.style.maxHeight = null;
                if (otherIcon) otherIcon.textContent = "+";
            }
        });

        // Toggle active state for current item
        faqItem.classList.toggle("active");

        if (faqItem.classList.contains("active")) {
            faqAnswer.style.maxHeight = faqAnswer.scrollHeight + "px";
            if (faqIcon) faqIcon.textContent = "−"; // Changes to minus sign
        } else {
            faqAnswer.style.maxHeight = null;
            if (faqIcon) faqIcon.textContent = "+"; // Resets to plus sign
        }
    });
});
    });

    function showError(errorId, inputElement) {
        document.getElementById(errorId).style.display = "block";
        inputElement.style.borderColor = "var(--error-red)";
    }

    function hideError(errorId, inputElement) {
        document.getElementById(errorId).style.display = "none";
        inputElement.style.borderColor = "#ccc";
    }
});

// --- ACADEMIC DEPARTMENTS TAB SWITCHING ---
const tabBtns = document.querySelectorAll(".dept-tabs .tab-btn");
const deptPanels = document.querySelectorAll(".dept-content-panel");

tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        // Remove active class from all buttons and panels
        tabBtns.forEach(b => b.classList.remove("active"));
        deptPanels.forEach(p => p.classList.remove("active"));

        // Add active class to clicked button
        btn.classList.add("active");

        // Show corresponding target panel
        const targetTab = btn.getAttribute("data-tab");
        const activePanel = document.getElementById(targetTab);
        if (activePanel) {
            activePanel.classList.add("active");
        }
    });
});