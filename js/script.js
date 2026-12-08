// Mat Man Saloon - simple script used by every page.
// youtube knownlege.
// Job: checks the form, then opens WhatsApp with the customer's message written.

var WHATSAPP = "256708434666";

function setupContactForm() {
  var f = document.getElementById("contactForm");
  if (f === null) {                                      // this page has no form
    return;
  }
  var msg = document.getElementById("formMsg");          // place to show errors or success

  f.onsubmit = function (e) {                            // runs when "Send" is pressed
    e.preventDefault();                                  // stop the page from reloading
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
    if (problems !== "") {                               // something is missing: show it and stop
      msg.className = "bad";
      msg.innerHTML = problems;
      return;
    }
    // everything is correct: write the WhatsApp message and open WhatsApp
    var text = "Hello Mat Man Saloon, my name is " + f.cname.value.trim() + ". ";
    text += "My WhatsApp: " + f.phone.value.trim() + ". ";
    text += "Message: " + f.note.value.trim();
    var link = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
    msg.className = "good";
    msg.innerHTML = 'WhatsApp is opening with your message. If it does not open, <a href="' + link + '" target="_blank" rel="noopener">tap here to send it</a>.';
    window.open(link, "_blank");
  };
}
document.addEventListener("DOMContentLoaded", setupContactForm);
