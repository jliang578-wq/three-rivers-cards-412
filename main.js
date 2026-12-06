/* ==========================================================
   Three Rivers Cards 412 - shared JavaScript
   IST 250 Individual Assignment 4 - Jeffrey Liang
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
  setUpNavigation();
  setUpBackToTop();
  setUpFlipCard();
  setUpFaq();
  setUpGradeEstimator();
  setUpProfitCalculator();
  setUpSuppliesFilter();
  setUpContactForm();
  setFooterYear();
});

/* ---------- Mobile menu and active page highlight ---------- */
function setUpNavigation() {
  var toggle = document.getElementById("menu-toggle");
  var nav = document.getElementById("main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.textContent = isOpen ? "✕" : "☰";
    });
  }

  // Mark the link for the current page as active
  var current = window.location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll("#main-nav a");
  links.forEach(function (link) {
    if (link.getAttribute("href") === current) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}

/* ---------- Back-to-top button ---------- */
function setUpBackToTop() {
  var button = document.getElementById("back-to-top");
  if (!button) {
    return;
  }

  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      button.classList.add("visible");
    } else {
      button.classList.remove("visible");
    }
  });

  button.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- Flip card on the home page ---------- */
function setUpFlipCard() {
  var wrap = document.getElementById("flip-wrap");
  var card = document.getElementById("flip-card");
  if (!wrap || !card) {
    return;
  }

  function flip() {
    card.classList.toggle("flipped");
  }

  wrap.addEventListener("click", flip);
  wrap.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      flip();
    }
  });
}

/* ---------- FAQ accordion ---------- */
function setUpFaq() {
  var questions = document.querySelectorAll(".faq-question");
  questions.forEach(function (question) {
    question.addEventListener("click", function () {
      var item = question.parentElement;
      var isOpen = item.classList.toggle("open");
      question.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  });
}

/* ---------- Grade estimator (grading page) ---------- */
function setUpGradeEstimator() {
  var button = document.getElementById("estimate-btn");
  if (!button) {
    return;
  }

  button.addEventListener("click", function () {
    var ids = ["centering", "corners", "edges", "surface"];
    var scores = ids.map(function (id) {
      return Number(document.getElementById(id).value);
    });

    var lowest = Math.min.apply(null, scores);
    var total = scores.reduce(function (sum, value) {
      return sum + value;
    }, 0);
    var average = total / scores.length;

    // Graders let the weakest area hold the grade down, so the
    // estimate leans toward the lowest score instead of the average.
    var estimate = Math.round(lowest * 0.7 + average * 0.3);
    estimate = Math.max(1, Math.min(10, estimate));

    var names = {
      10: "Gem Mint", 9: "Mint", 8: "Near Mint-Mint", 7: "Near Mint",
      6: "Excellent-Mint", 5: "Excellent", 4: "Very Good-Excellent",
      3: "Very Good", 2: "Good", 1: "Poor"
    };

    var weakest = ids[scores.indexOf(lowest)];
    var result = document.getElementById("estimate-result");
    result.innerHTML =
      "Estimated grade: <strong>" + estimate + " (" + names[estimate] + ")</strong>. " +
      "Your weakest area is <strong>" + weakest + "</strong>, so improving how you judge that " +
      "will help most. This is only a rough guide, since real graders look at the card in person.";
    result.hidden = false;

    // Highlight the matching row in the grade table
    var rows = document.querySelectorAll("#grade-table tbody tr");
    rows.forEach(function (row) {
      row.classList.toggle("selected", Number(row.dataset.grade) === estimate);
    });
  });
}

/* ---------- Profit calculator (buying & selling page) ---------- */
function setUpProfitCalculator() {
  var form = document.getElementById("profit-form");
  if (!form) {
    return;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var price = Number(document.getElementById("sale-price").value) || 0;
    var shipCharged = Number(document.getElementById("ship-charged").value) || 0;
    var feeRate = Number(document.getElementById("fee-rate").value) || 0;
    var orderFee = Number(document.getElementById("order-fee").value) || 0;
    var cost = Number(document.getElementById("card-cost").value) || 0;
    var shipCost = Number(document.getElementById("ship-cost").value) || 0;

    var fees = (price + shipCharged) * (feeRate / 100) + orderFee;
    var profit = price + shipCharged - fees - cost - shipCost;
    var result = document.getElementById("profit-result");

    var message =
      "Fees: <strong>$" + fees.toFixed(2) + "</strong><br>" +
      "Profit: <strong>$" + profit.toFixed(2) + "</strong>";

    if (profit < 0) {
      message += "<br>You would lose money on this sale. Try a higher price or cheaper shipping.";
    } else if (cost > 0) {
      var roi = (profit / cost) * 100;
      message += "<br>Return on what you paid: <strong>" + roi.toFixed(0) + "%</strong>";
    }

    result.innerHTML = message;
    result.hidden = false;
  });
}

/* ---------- Supplies table filter (care page) ---------- */
function setUpSuppliesFilter() {
  var buttons = document.querySelectorAll("[data-filter]");
  if (buttons.length === 0) {
    return;
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.dataset.filter;
      buttons.forEach(function (b) {
        var isActive = b === button;
        b.classList.toggle("active-filter", isActive);
        b.classList.toggle("btn-dark", isActive);
        b.classList.toggle("btn-outline-dark", !isActive);
      });

      var rows = document.querySelectorAll("#supplies-table tbody tr");
      rows.forEach(function (row) {
        var show = filter === "all" || row.dataset.use.indexOf(filter) !== -1;
        row.style.display = show ? "" : "none";
      });
    });
  });
}

/* ---------- Contact form ---------- */
function setUpContactForm() {
  var form = document.getElementById("contact-form");
  if (!form) {
    return;
  }

  var messageBox = document.getElementById("message");
  var counter = document.getElementById("char-count");
  var maxLength = Number(messageBox.getAttribute("maxlength"));

  messageBox.addEventListener("input", function () {
    counter.textContent = messageBox.value.length + " / " + maxLength;
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Use Bootstrap's validation styles
    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      return;
    }

    var name = document.getElementById("name").value.trim();
    var topic = document.getElementById("topic");
    var topicText = topic.options[topic.selectedIndex].text;

    var alertBox = document.getElementById("form-message");
    alertBox.innerHTML =
      "<strong>Thanks, " + escapeHtml(name) + "!</strong> Your message about “" +
      escapeHtml(topicText) + "” was received. I usually reply within two days.";
    alertBox.classList.add("show");

    form.reset();
    form.classList.remove("was-validated");
    counter.textContent = "0 / " + maxLength;
  });
}

function escapeHtml(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* ---------- Footer year ---------- */
function setFooterYear() {
  var year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
}
