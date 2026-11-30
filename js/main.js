(function () {
  "use strict";

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && header && nav) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Hours are America/New_York: Mon-Fri 9:00-19:00, Sat 9:00-18:00, Sun closed.
  function nyNow() {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(new Date());
    var map = {};
    parts.forEach(function (p) { map[p.type] = p.value; });
    var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return { day: days[map.weekday], minutes: parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10) };
  }

  function hoursFor(day) {
    if (day >= 1 && day <= 5) return { open: 9 * 60, close: 19 * 60, label: "9:00 AM to 7:00 PM" };
    if (day === 6) return { open: 9 * 60, close: 18 * 60, label: "9:00 AM to 6:00 PM" };
    return null;
  }

  var now = nyNow();
  document.querySelectorAll("tr[data-day]").forEach(function (row) {
    if (parseInt(row.getAttribute("data-day"), 10) === now.day) row.classList.add("is-today");
  });

  var status = document.getElementById("open-status");
  if (status) {
    var today = hoursFor(now.day);
    var text;
    var state;
    if (today && now.minutes >= today.open && now.minutes < today.close) {
      text = "Open now · Today " + today.label;
      state = "open";
    } else if (today && now.minutes < today.open) {
      text = "Closed now · Opens today at " + (today.open === 9 * 60 ? "9:00 AM" : "");
      state = "closed";
    } else {
      var d = (now.day + 1) % 7;
      var next = hoursFor(d);
      var names = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      var steps = 1;
      while (!next && steps < 7) {
        d = (d + 1) % 7;
        next = hoursFor(d);
        steps++;
      }
      text = "Closed now · Opens " + names[d] + " at 9:00 AM";
      state = "closed";
    }
    status.textContent = text;
    status.setAttribute("data-state", state);
  }
})();
