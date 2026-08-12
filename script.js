const mobileMenuButton = document.getElementById("mobileMenuButton");
const mobileMenu = document.getElementById("mobileMenu");
const desktopMediaQuery = window.matchMedia("(min-width: 801px)");
const reducedMotionQuery = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

function setMobileMenu(open, { returnFocus = false } = {}) {
  if (!mobileMenuButton || !mobileMenu) {
    return;
  }

  const icon = mobileMenuButton.querySelector("i");

  mobileMenu.classList.toggle("active", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  mobileMenuButton.setAttribute("aria-expanded", String(open));
  mobileMenuButton.setAttribute(
    "aria-label",
    open ? "Close navigation menu" : "Open navigation menu"
  );

  if (icon) {
    icon.classList.toggle("fa-bars", !open);
    icon.classList.toggle("fa-xmark", open);
  }

  if (returnFocus) {
    mobileMenuButton.focus();
  }
}

if (mobileMenuButton && mobileMenu) {
  setMobileMenu(false);

  mobileMenuButton.addEventListener("click", () => {
    const open =
      mobileMenuButton.getAttribute("aria-expanded") !== "true";

    setMobileMenu(open);

    if (open) {
      mobileMenu.querySelector("a")?.focus();
    }
  });

  mobileMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  document.addEventListener("click", event => {
    if (
      mobileMenuButton.getAttribute("aria-expanded") === "true" &&
      !mobileMenu.contains(event.target) &&
      !mobileMenuButton.contains(event.target)
    ) {
      setMobileMenu(false);
    }
  });

  document.addEventListener("keydown", event => {
    if (
      event.key === "Escape" &&
      mobileMenuButton.getAttribute("aria-expanded") === "true"
    ) {
      setMobileMenu(false, { returnFocus: true });
    }
  });

  desktopMediaQuery.addEventListener("change", event => {
    if (event.matches) {
      setMobileMenu(false);
    }
  });
}

const architectureNodes = document.querySelectorAll(
  ".architecture-node"
);
const architectureTooltip = document.getElementById(
  "architectureTooltip"
);
const tooltipTitle = document.getElementById("tooltipTitle");
const tooltipDescription = document.getElementById(
  "tooltipDescription"
);

function closeArchitectureTooltip() {
  architectureNodes.forEach(node => {
    node.classList.remove("active");
    node.setAttribute("aria-expanded", "false");
  });

  if (architectureTooltip) {
    architectureTooltip.classList.remove("active");
    architectureTooltip.setAttribute("aria-hidden", "true");
  }
}

if (
  architectureTooltip &&
  tooltipTitle &&
  tooltipDescription
) {
  architectureNodes.forEach(node => {
    node.addEventListener("click", () => {
      const isActive = node.classList.contains("active");

      closeArchitectureTooltip();

      if (isActive) {
        return;
      }

      node.classList.add("active");
      node.setAttribute("aria-expanded", "true");
      tooltipTitle.textContent = node.dataset.title ?? "";
      tooltipDescription.textContent =
        node.dataset.description ?? "";
      architectureTooltip.classList.add("active");
      architectureTooltip.setAttribute("aria-hidden", "false");
    });
  });

  document.addEventListener("click", event => {
    if (!event.target.closest(".architecture")) {
      closeArchitectureTooltip();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeArchitectureTooltip();
    }
  });
}

const revealElements = document.querySelectorAll(".reveal");

if (
  reducedMotionQuery.matches ||
  !("IntersectionObserver" in window)
) {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
} else {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
}

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(
  ".nav-links a, .mobile-menu a"
);

function setActiveNavigation(sectionId) {
  navigationLinks.forEach(link => {
    const isActive =
      link.getAttribute("href") === `#${sectionId}`;

    link.classList.toggle("active", isActive);

    if (isActive) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveNavigation(entry.target.id);
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach(section => {
    sectionObserver.observe(section);
  });
}
