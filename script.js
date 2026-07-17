
const mobileMenuButton =
  document.getElementById("mobileMenuButton");

const mobileMenu =
  document.getElementById("mobileMenu");


if (mobileMenuButton && mobileMenu) {

  mobileMenuButton.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");

    const icon =
      mobileMenuButton.querySelector("i");

    if (mobileMenu.classList.contains("active")) {

      icon.classList.remove("fa-bars");

      icon.classList.add("fa-xmark");

    } else {

      icon.classList.remove("fa-xmark");

      icon.classList.add("fa-bars");

    }

  });


  mobileMenu
    .querySelectorAll("a")
    .forEach(link => {

      link.addEventListener("click", () => {

        mobileMenu.classList.remove("active");

        const icon =
          mobileMenuButton.querySelector("i");

        icon.classList.remove("fa-xmark");

        icon.classList.add("fa-bars");

      });

    });

}

const architectureNodes =
  document.querySelectorAll(".architecture-node");

const architectureTooltip =
  document.getElementById("architectureTooltip");

const tooltipTitle =
  document.getElementById("tooltipTitle");

const tooltipDescription =
  document.getElementById("tooltipDescription");


architectureNodes.forEach(node => {

  node.addEventListener("click", () => {

    const isActive =
      node.classList.contains("active");


    architectureNodes.forEach(item => {

      item.classList.remove("active");

    });


    if (isActive) {

      architectureTooltip.classList.remove("active");

      return;

    }


    node.classList.add("active");


    tooltipTitle.textContent =
      node.dataset.title;


    tooltipDescription.textContent =
      node.dataset.description;


    architectureTooltip.classList.add("active");

  });

});


document.addEventListener("click", event => {

  const clickedInsideArchitecture =
    event.target.closest(".architecture");

  if (!clickedInsideArchitecture) {

    architectureNodes.forEach(node => {

      node.classList.remove("active");

    });

    architectureTooltip.classList.remove("active");

  }

});

const revealElements =
  document.querySelectorAll(".reveal");


const revealObserver =
  new IntersectionObserver(

    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          revealObserver.unobserve(
            entry.target
          );

        }

      });

    },

    {

      threshold: 0.12

    }

  );


revealElements.forEach(element => {

  revealObserver.observe(element);

});


const sections =
  document.querySelectorAll("section[id]");

const navLinks =
  document.querySelectorAll(".nav-links a");


const sectionObserver =
  new IntersectionObserver(

    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          navLinks.forEach(link => {

            link.classList.remove("active");

          });


          const activeLink =
            document.querySelector(
              `.nav-links a[href="#${entry.target.id}"]`
            );


          if (activeLink) {

            activeLink.classList.add("active");

          }

        }

      });

    },

    {

      rootMargin: "-40% 0px -50% 0px"

    }

  );


sections.forEach(section => {

  sectionObserver.observe(section);

});


document
  .querySelectorAll('a[href^="#"]')
  .forEach(link => {

    link.addEventListener("click", event => {

      const targetId =
        link.getAttribute("href");


      if (
        !targetId ||
        targetId === "#"
      ) {

        return;

      }


      const target =
        document.querySelector(targetId);


      if (!target) {

        return;

      }


      event.preventDefault();


      const headerHeight =
        document.querySelector(
          ".site-header"
        ).offsetHeight;


      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        headerHeight -
        20;


      window.scrollTo({

        top: targetPosition,

        behavior: "smooth"

      });

    });

  });

const prefersReducedMotion =
  window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );


if (prefersReducedMotion.matches) {

  document.documentElement.style.scrollBehavior =
    "auto";

}
