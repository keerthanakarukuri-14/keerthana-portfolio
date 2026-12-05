/* ============================================================
   KEERTHANA PORTFOLIO - JAVASCRIPT
   ------------------------------------------------------------
   This file handles six simple things:
   1. Opening and closing the mobile menu
   2. Smooth scrolling for navigation links
   3. Highlighting the active navigation link
   4. Showing the header shadow and back-to-top button
   5. Returning to the top when the back-to-top button is clicked
   6. Revealing sections while scrolling

   The script is loaded at the end of index.html, so all
   HTML elements already exist when this code runs.
============================================================ */

/* ---------- 1. GET THE ELEMENTS WE NEED ---------- */
const header = document.getElementById("siteHeader");
const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
const allNavLinks = document.querySelectorAll(".nav-link");
const allSections = document.querySelectorAll("section[id]");
const backToTopButton = document.getElementById("backToTop");
const revealElements = document.querySelectorAll(".reveal");

/* ============================================================
   FUNCTION 1: closeMenu
   Hides the mobile menu and resets the hamburger button.
============================================================ */
function closeMenu() {
  navLinks.classList.remove("open");
  menuButton.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
}

/* ============================================================
   FUNCTION 2: Mobile menu button
   Each click opens the menu if it is closed, or closes it
   if it is already open.
============================================================ */
menuButton.addEventListener("click", function () {
  const menuIsOpen = navLinks.classList.toggle("open");

  menuButton.classList.toggle("open", menuIsOpen);
  menuButton.setAttribute("aria-expanded", menuIsOpen);
  menuButton.setAttribute("aria-label", menuIsOpen ? "Close menu" : "Open menu");
});

/* Pressing the Escape key also closes the menu */
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeMenu();
  }
});

/* If the screen becomes wide (for example after rotating a tablet),
   close the mobile menu so it cannot stay open in the background. */
window.addEventListener("resize", function () {
  if (window.innerWidth > 900) {
    closeMenu();
  }
});

/* ============================================================
   FUNCTION 3: Smooth navigation
   When a navigation link is clicked, scroll smoothly to its
   section and then close the mobile menu.
============================================================ */
allNavLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      event.preventDefault();
      targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    closeMenu();
  });
});

/* ============================================================
   FUNCTION 4: handleScroll
   Runs every time the page is scrolled. It:
   - adds a small shadow to the header
   - shows or hides the back-to-top button
   - highlights the navigation link of the visible section
============================================================ */
function handleScroll() {
  /* Add a shadow to the header after scrolling a little */
  if (window.scrollY > 10) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

  /* Show the back-to-top button after scrolling down 500px */
  if (window.scrollY > 500) {
    backToTopButton.classList.add("show");
  } else {
    backToTopButton.classList.remove("show");
  }

  /* Find the section currently near the top of the screen */
  let currentSectionId = "home";

  allSections.forEach(function (section) {
    const sectionTop = section.offsetTop - 140;

    if (window.scrollY >= sectionTop) {
      currentSectionId = section.id;
    }
  });

  /* If the page is at the very bottom, mark Contact as active */
  const pageBottom = window.innerHeight + window.scrollY;
  if (pageBottom >= document.documentElement.scrollHeight - 5) {
    currentSectionId = "contact";
  }

  /* Add the "active" class only to the matching navigation link */
  allNavLinks.forEach(function (link) {
    const isActive = link.getAttribute("href") === "#" + currentSectionId;
    link.classList.toggle("active", isActive);

    /* aria-current helps screen readers announce the current section */
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", handleScroll);
handleScroll(); /* Run once when the page loads */

/* ============================================================
   FUNCTION 5: Back-to-top button
   Scrolls the page smoothly back to the top.
============================================================ */
backToTopButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ============================================================
   FUNCTION 6: Scroll reveal animation
   The IntersectionObserver watches elements with the
   "reveal" class. When an element enters the screen,
   the "visible" class is added and it fades into view.
============================================================ */
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach(function (element) {
    revealObserver.observe(element);
  });
} else {
  /* Older browsers simply show everything without animation */
  revealElements.forEach(function (element) {
    element.classList.add("visible");
  });
}
