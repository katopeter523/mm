// Mat Man Saloon - simple script used by every page.
// Starter written with help from Claude (AI). I edited it and can explain it.
// This file does 4 small jobs:
//   1. Puts the WhatsApp link, phone number and opening hours into the pages
//   2. Shows the "Open now / Closed now" badge
//   3. Shows the "Our services" boxes
//   4. Sends the Contact form to WhatsApp

// ===== SETTINGS: change these =====
var WHATSAPP = "256708434666";       // WhatsApp number with country code. No + and no spaces
var PHONE_TEXT = "+256 708 434666";  // how the number looks on the website
var HOURS_TEXT = "Every day: 8:30 am to 11:30 pm";  // opening hours shown to visitors
var OPEN_TIME = 8.5;     // opens at 8:30 am (8.5 = 8 hours and a half)
var CLOSE_TIME = 23.5;   // closes at 11:30 pm (23.5 = 23 hours and a half)

// ===== OUR SERVICES: each line is one box on the Home and About pages =====
var PERKS = [
  {title: "Free parking", text: "Park your car safely right at the saloon."},
  {title: "Free drinks", text: "Relax with a free drink while you wait."},
  {title: "15 years of experience", text: "Skilled barbers who have cut hair for 15 years."},
  {title: "Clean tools", text: "Tools are cleaned for every customer."},
  {title: "Kid-friendly", text: "Patient barbers for children."}
];

// JOB 1: put the contact details into every page.
// Any HTML tag with data-whatsapp, data-phone or data-hours gets filled here.
function fillContacts() {
  var i;
  var links = document.querySelectorAll("[data-whatsapp]");   // find all WhatsApp links
  for (i = 0; i < links.length; i++) {
    links[i].href = "https://wa.me/" + WHATSAPP;               // set the WhatsApp address
  }
  var phones = document.querySelectorAll("[data-phone]");
  for (i = 0; i < phones.length; i++) {
    phones[i].textContent = PHONE_TEXT;                        // write the phone number
  }
  var hours = document.querySelectorAll("[data-hours]");
  for (i = 0; i < hours.length; i++) {
    hours[i].textContent = HOURS_TEXT;                         // write the opening hours
  }
}

// JOB 2: show "Open now" or "Closed now" using the computer's clock.
function showStatus() {
  var now = new Date();                                        // the current date and time
  var time = now.getHours() + now.getMinutes() / 60;           // e.g. 9:30 becomes 9.5
  var open = false;
  if (time >= OPEN_TIME && time < CLOSE_TIME) {                // inside opening hours?
    open = true;
  }
  var badges = document.querySelectorAll("[data-status]");
  for (var i = 0; i < badges.length; i++) {
    if (open) {
      badges[i].textContent = "Open now";
      badges[i].className = "status open";                     // green badge (see CSS)
    } else {
      badges[i].textContent = "Closed now";
      badges[i].className = "status closed";                   // red badge (see CSS)
    }
  }
}

// JOB 3: build the "Our services" boxes from the PERKS list.
function showPerks() {
  var box = document.getElementById("perks");
  if (box === null) {                                          // this page has no services box
    return;
  }
  var html = "";
  for (var i = 0; i < PERKS.length; i++) {                     // one box for each line in PERKS
    html += '<article class="box"><h3>' + PERKS[i].title + "</h3><p>" + PERKS[i].text + "</p></article>";
  }
  box.innerHTML = html;                                        // put the boxes on the page
}

// JOB 4: Contact form. Checks the answers, then opens WhatsApp with the message written.
function setupContactForm() {
  var f = document.getElementById("contactForm");
  if (f === null) {                                            // this page has no form
    return;
  }
  var msg = document.getElementById("formMsg");                // place to show errors or success

  f.onsubmit = function (e) {                                  // runs when "Send" is pressed
    e.preventDefault();                                        // stop the page from reloading
    var problems = "";
    if (f.cname.value.trim().length < 2) {
      problems += "Please type your name.<br>";
    }
    if (f.phone.value.trim().length < 9) {
      problems += "Please type your WhatsApp number.<br>";
    }
    if (f.note.value.trim().length < 5) {
      problems += "Please write your message (date, time and type of hair).<br>";
    }
    if (problems !== "") {                                     // something is missing: show it and stop
      msg.className = "bad";
      msg.innerHTML = problems;
      return;
    }
    // everything is correct: write the WhatsApp message
    var text = "Hello Mat Man Saloon, my name is " + f.cname.value.trim() + ". ";
    text += "My WhatsApp: " + f.phone.value.trim() + ". ";
    text += "Message: " + f.note.value.trim();
    var link = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
    msg.className = "good";
    msg.innerHTML = 'WhatsApp is opening with your message. If it does not open, <a href="' + link + '" target="_blank" rel="noopener">tap here to send it</a>.';
    window.open(link, "_blank");                               // open WhatsApp
  };
}

// START: run the 4 jobs when the page has finished loading
document.addEventListener("DOMContentLoaded", function () {
  fillContacts();
  showStatus();
  showPerks();
  setupContactForm();
});
