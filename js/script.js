// Mat Man Saloon WhatsApp contact form

var WHATSAPP = "256708434666";

function setupContactForm() {

  var f = document.getElementById("contactForm");

  if (f === null) {
    return;
  }

  var msg = document.getElementById("formMsg");

  f.onsubmit = function (e) {

    e.preventDefault();

    var name = document.getElementById("cname").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var note = document.getElementById("note").value.trim();

    var problems = "";

    if (name.length < 2) {
      problems += "Please type your name.\n";
    }

    if (phone.length < 9) {
      problems += "Please enter a valid WhatsApp number.\n";
    }

    if (note.length < 5) {
      problems += "Please write your appointment details.\n";
    }

    if (problems !== "") {
      msg.className = "bad";
      msg.textContent = problems;
      return;
    }

    // Prepare WhatsApp message

    var text = "Hello Mat Man Saloon!\n\n";
    text += "Customer name: " + name + "\n";
    text += "Customer WhatsApp: " + phone + "\n";
    text += "Appointment details: " + note;

    var link = "https://wa.me/" + WHATSAPP +
               "?text=" + encodeURIComponent(text);

    msg.className = "good";
    msg.textContent = "Opening WhatsApp...";

    // Open WhatsApp
    window.location.href = link;

  };
}

document.addEventListener("DOMContentLoaded", setupContactForm);