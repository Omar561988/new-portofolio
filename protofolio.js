    const themeToggle = document.getElementById("themeToggle");
    const langToggle = document.getElementById("langToggle");
    const body = document.body;
    const navbar = document.querySelector(".navbar");

    themeToggle.addEventListener("click", () => {
      body.classList.toggle("light-mode");
      body.classList.toggle("dark-mode");

      if (body.classList.contains("light-mode")) {
        themeToggle.textContent = "🌙";
        themeToggle.classList.remove("btn-light");
        themeToggle.classList.add("btn-dark");
        navbar.classList.remove("navbar-dark");
        navbar.classList.add("navbar-light");
      } else {
        themeToggle.textContent = "☀️";
        themeToggle.classList.remove("btn-dark");
        themeToggle.classList.add("btn-light");
        navbar.classList.remove("navbar-light");
        navbar.classList.add("navbar-dark");
      }
    });

    langToggle.addEventListener("click", () => {
      const isEnglish = document.documentElement.lang === "en";
      if (isEnglish) {
        document.documentElement.lang = "ar";
        document.documentElement.dir = "rtl";
        langToggle.textContent = "🌐 English";
        document.querySelectorAll("[data-ar]").forEach(el => {
          el.textContent = el.getAttribute("data-ar");
        });
      } else {
        document.documentElement.lang = "en";
        document.documentElement.dir = "ltr";
        langToggle.textContent = "🌐 عربي";
        document.querySelectorAll("[data-en]").forEach(el => {
          el.textContent = el.getAttribute("data-en");
        });
      }
    });