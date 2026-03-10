/* =========================
   CampusCatalyst Main JS
   ========================= */

/* ---------- GET STARTED BUTTON ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const getStartedBtn = document.getElementById("getStartedBtn");
  const loginBtn = document.getElementById("loginBtn"); 

  if (getStartedBtn) {
    getStartedBtn.addEventListener("click", () => {
      window.location.href = "login.html";
    });
  }
  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      window.location.href = "login.html";
    });
  }

});


/* ---------- LOGIN LOGIC ---------- */
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {
      alert("Please enter both username and password");
      return;
    }

    // Simple demo validation (can replace later with backend)
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("user", username);

    window.location.href = "welcome.html";
  });
}

/* ---------- PAGE PROTECTION ---------- */
const protectedPages = [
  "welcome.html",
  "studyplanner.html",
  "carrer-guidance.html",
  "skills.html"
];

const currentPage = window.location.pathname.split("/").pop();

if (protectedPages.includes(currentPage)) {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (!isLoggedIn) {
    window.location.href = "login.html";
  }
}

/* ---------- LOGOUT ---------- */
const logoutLinks = document.querySelectorAll('a[href="login.html"]');

logoutLinks.forEach(link => {
  link.addEventListener("click", () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
  });
});

/* ABOUT PAGE */
function goBack() {
  if (document.referrer !== "") {
    window.history.back();
  } else {
    window.location.href = "visiting.html";
  }
}


/* ---------- LEARN MORE BUTTON ---------- */
const learnMoreBtn = document.getElementById("learnMoreBtn");

if (learnMoreBtn) {
  learnMoreBtn.addEventListener("click", () => {
    window.location.href = "learn-more.html";
  });
}


/* ---------- LEARN MORE PROTECTION ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const learnMoreLinks = document.querySelectorAll(".learn-more-link");

  learnMoreLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      const isLoggedIn = localStorage.getItem("isLoggedIn");

      if (!isLoggedIn) {
        e.preventDefault(); // stop navigation
        alert("Please login or register first to continue 😊");
        window.location.href = "login.html"; // optional redirect
      }
    });
  });
});


/* ---------- HOME BUTTON ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const homeBtn = document.getElementById("home");

  if (homeBtn) {
    homeBtn.addEventListener("click", () => {
      window.location.href = "visitingpage.html";
    });
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const registerForm = document.getElementById("registerForm");

  registerForm.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page reload

    // Get input values
    const email = document.getElementById("email").value.trim();
    const fullName = document.getElementById("fullName").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // Simple validation
    if (email === "" || fullName === "" || username === "" || password === "") {
      alert("Please fill all the fields");
      return;
    }

    // Store data (frontend demo)
    const user = {
      email: email,
      fullName: fullName,
      username: username,
      password: password
    };

    localStorage.setItem("campusCatalystUser", JSON.stringify(user));

    // Success message
    alert("Registration successful! Please login.");

    // Redirect to login page
    window.location.href = "login.html";
  });
});











//popup for exams//

document.addEventListener("DOMContentLoaded", () => {

  // popup exists only on detail pages
  const modal = document.getElementById("popup");
  if (!modal) return;

  const title = document.getElementById("popup-title");
  const text = document.getElementById("popup-text");
  const closeBtn = modal.querySelector(".close");

  // only buttons with class="open"
  const links = document.querySelectorAll(".open[data-title]");

  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();

      // set content FIRST
      title.textContent = link.dataset.title;

      const points = link.dataset.text.split("|");
      text.innerHTML =
        "<ul>" +
        points.map(p => `<li>${p.trim()}</li>`).join("") +
        "</ul>";

      // 🔑 IMPORTANT ORDER (prevents shift)
      modal.classList.add("show");   // animation state first
      modal.style.display = "flex"; // then show
    });
  });

  // close button
  closeBtn.addEventListener("click", closeModal);

  // click outside popup
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });

  function closeModal() {
    modal.classList.remove("show");
    setTimeout(() => {
      modal.style.display = "none";
    }, 300);
  }

});


//popup for skills learning//

document.addEventListener("DOMContentLoaded", () => {

  const modal = document.getElementById("detailsModal");
  if (!modal) return;

  const title = document.getElementById("modalTitle");
  const text = document.getElementById("modalText");
  const closeBtn = modal.querySelector(".close-btn");

  document.querySelectorAll(".view-link[data-title]").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();

      title.textContent = link.dataset.title;

      const points = link.dataset.text.split("|");
      text.innerHTML =
        "<ul>" +
        points.map(p => `<li>${p.trim()}</li>`).join("") +
        "</ul>";

      // 🔑 PERFECT OPEN SEQUENCE
      modal.style.display = "block";     // appear
      modal.classList.remove("show");    // reset animation

      setTimeout(() => {
        modal.classList.add("show");     // smooth entrance
      }, 20); // tiny delay → smooth, no shift
    });
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });

  function closeModal() {
    modal.classList.remove("show");
    setTimeout(() => {
      modal.style.display = "none";
    }, 300);
  }

});


//learn more button working//
// Home & Login buttons navigation

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "pal250714",  // ❌ wrong
  database: "campuscatalyst"
});















































/* =========================
   CampusCatalyst Main JS
   ========================= */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- GET STARTED BUTTON ---------- */
  const getStartedBtn = document.getElementById("getStartedBtn");
  const loginBtn = document.getElementById("loginBtn");

  if (getStartedBtn) {
    getStartedBtn.addEventListener("click", () => {
      window.location.href = "login.html";
    });
  }

  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      window.location.href = "login.html";
    });
  }


  /* ---------- LOGIN ---------- */
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!email || !password) {
        alert("Please enter both email and password");
        return;
      }

      fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      })
      .then(res => res.json())
      .then(data => {
        if (data.message === "Login Successful ✅") {
          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("user", data.user.full_name);
          window.location.href = "welcome.html";
        } else {
          alert(data);
        }
      })
      .catch(() => alert("Login failed ❌"));
    });
  }


  /* ---------- REGISTER ---------- */
  const registerForm = document.getElementById("registerForm");

  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const full_name = document.getElementById("fullName").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!full_name || !email || !password) {
        alert("Please fill all required fields");
        return;
      }

      fetch("http://localhost:3000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          full_name,
          email,
          password,
          college_name: "",
          course: "",
          year_of_study: ""
        })
      })
      .then(res => res.text())
      .then(data => {
        alert(data);
        window.location.href = "login.html";
      })
      .catch(() => alert("Registration failed ❌"));
    });
  }


  /* ---------- PAGE PROTECTION ---------- */
  const protectedPages = [
    "welcome.html",
    "studyplanner.html",
    "carrer-guidance.html",
    "skills.html"
  ];

  const currentPage = window.location.pathname.split("/").pop();

  if (protectedPages.includes(currentPage)) {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      window.location.href = "login.html";
    }
  }


  /* ---------- LOGOUT ---------- */
  const logoutLinks = document.querySelectorAll('a[href="login.html"]');

  logoutLinks.forEach(link => {
    link.addEventListener("click", () => {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("user");
    });
  });

});



