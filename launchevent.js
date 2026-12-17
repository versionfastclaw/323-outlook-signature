/*
 * 323 Staffing Solutions - phone signature add-in.
 * Runs when a new message, reply or forward is started in Outlook for iOS or Android
 * and inserts the company signature. Does nothing anywhere else.
 */

// Only the people listed here get a phone signature. Keys are lowercase email addresses.
var STAFF = {
  "logan@323staffingsolutions.com": {
    "name": "Logan Buckman",
    "title": "",
    "phone": "(270) 240-1010",
    "address": [
      "329 Washington Avenue, Owensboro, KY 42301"
    ]
  },
  "alex.lawless@323staffingsolutions.com": {
    "name": "Alex Lawless",
    "title": "Account Recruiting Lead",
    "phone": "(270) 240-1010",
    "address": [
      "329 Washington Avenue, Owensboro, KY 42301"
    ]
  },
  "scott.pulliam@323staffingsolutions.com": {
    "name": "Scott Pulliam",
    "title": "Corporate Recruiting Manager",
    "phone": "(270) 240-1010",
    "address": [
      "329 Washington Avenue, Owensboro, KY 42301"
    ]
  },
  "wes.roberts@323staffingsolutions.com": {
    "name": "Wes Roberts",
    "title": "Corporate Business Development Manager",
    "phone": "(270) 240-1010",
    "address": [
      "329 Washington Avenue, Owensboro, KY 42301"
    ]
  },
  "rachel.jozwick@323staffingsolutions.com": {
    "name": "Rachel Jozwick",
    "title": "Accounting Manager",
    "phone": "(270) 240-1010",
    "address": [
      "329 Washington Avenue, Owensboro, KY 42301"
    ]
  },
  "antonio.montejo@323staffingsolutions.com": {
    "name": "Antonio Montejo",
    "title": "Recruiter",
    "phone": "(270) 240-1010",
    "address": [
      "329 Washington Avenue, Owensboro, KY 42301"
    ]
  },
  "emni.villanueva@323staffingsolutions.com": {
    "name": "Emni Villanueva",
    "title": "Recruiter",
    "phone": "(270) 240-1010",
    "address": [
      "329 Washington Avenue, Owensboro, KY 42301"
    ]
  },
  "kenny@323staffingsolutions.com": {
    "name": "Kenny Buckman",
    "title": "",
    "phone": "(270) 240-1010",
    "address": [
      "329 Washington Avenue, Owensboro, KY 42301"
    ]
  },
  "tricia@323staffingsolutions.com": {
    "name": "Tricia Buckman",
    "title": "",
    "phone": "(270) 240-1010",
    "address": [
      "329 Washington Avenue, Owensboro, KY 42301"
    ]
  },
  "stefanie.mcivor@323staffingsolutions.com": {
    "name": "Stefanie McIvor",
    "title": "Business Development Associate",
    "phone": "(270) 240-1010",
    "address": [
      "650 US 31 W-Byp, Bowling Green, KY 42101"
    ]
  },
  "william.madison@323staffingsolutions.com": {
    "name": "William Madison",
    "title": "Branch Recruiting Supervisor",
    "phone": "(270) 240-1010 ext 301",
    "address": [
      "1230 Woodland Dr, Suite 210",
      "Elizabethtown, KY 42701"
    ]
  },
  "alexis.terhune@323staffingsolutions.com": {
    "name": "Alexis Terhune",
    "title": "Recruiter",
    "phone": "(270) 240-1010 ext 303",
    "address": [
      "1230 Woodland Dr, Suite 210",
      "Elizabethtown, KY 42701"
    ]
  },
  "jovanka.romero@323staffingsolutions.com": {
    "name": "Jovanka Romero",
    "title": "Staffing Partner",
    "phone": "(352) 404-4144",
    "address": [
      "Central Florida"
    ]
  },
  "joyce.rivera@323staffingsolutions.com": {
    "name": "Joyce Rivera",
    "title": "Staffing Partner",
    "phone": "(352) 404-4144",
    "address": [
      "Central Florida"
    ]
  },
  "lance.board@323staffingsolutions.com": {
    "name": "Lance Board",
    "title": "Recruiter",
    "phone": "(270) 240-1010",
    "address": [
      "329 Washington Avenue, Owensboro, KY 42301"
    ]
  },
  "marco.garcia@323staffingsolutions.com": {
    "name": "Marco Garcia",
    "title": "Recruiter",
    "phone": "(502) 795-3330",
    "address": []
  },
  "don.williams@323staffingsolutions.com": {
    "name": "Don Williams",
    "title": "Recruiter",
    "phone": "(812) 250-5512",
    "address": []
  },
  "matt.leach@323staffingsolutions.com": {
    "name": "Matthew Leach",
    "title": "Recruiter",
    "phone": "(270) 240-1010",
    "address": [
      "329 Washington Avenue, Owensboro, KY 42301"
    ]
  },
  "candelaria.reyes@323staffingsolutions.com": {
    "name": "Candelaria Reyes",
    "title": "Recruiter",
    "phone": "(270) 240-1010",
    "address": [
      "650 US 31 W-Byp, Bowling Green, KY 42101"
    ]
  },
  "courtney.mayer@323staffingsolutions.com": {
    "name": "Courtney Mayer",
    "title": "Administrative Assistant",
    "phone": "(270) 240-1010",
    "address": [
      "329 Washington Avenue, Owensboro, KY 42301"
    ]
  },
  "leslie.ortiz@323staffingsolutions.com": {
    "name": "Leslie Ortiz",
    "title": "Recruiter",
    "phone": "(270) 240-1010",
    "address": [
      "650 US 31 W-Byp, Bowling Green, KY 42101"
    ]
  },
  "reenee.fogle@323staffingsolutions.com": {
    "name": "Reenee Fogle",
    "title": "",
    "phone": "(270) 240-1010",
    "address": [
      "329 Washington Avenue, Owensboro, KY 42301"
    ]
  },
  "rhonda.lilly@323staffingsolutions.com": {
    "name": "Rhonda Lilly",
    "title": "Recruiter",
    "phone": "(270) 240-1010",
    "address": []
  },
  "claudia.avila@323staffingsolutions.com": {
    "name": "Claudia Avila",
    "title": "Recruiter",
    "phone": "(352) 404-4144",
    "address": [
      "Central Florida"
    ]
  },
  "melinda.lanham@323staffingsolutions.com": {
    "name": "Melinda Lanham",
    "title": "Administrative Assistant",
    "phone": "(270) 240-1010",
    "address": [
      "1230 Woodland Dr, Suite 210",
      "Elizabethtown, KY 42701"
    ]
  }
};

var IMAGE_BASE = "https://versionfastclaw.github.io/323-outlook-signature/images";

var DESKTOP_PLATFORMS = ["PC", "Mac", "OfficeOnline", "Universal"];

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function telLink(phone) {
  var parts = String(phone).split(/\s*(?:ext\.?|x)\s*/i);
  var digits = parts[0].replace(/\D/g, "");
  if (digits.length === 10) { digits = "1" + digits; }
  var link = "tel:+" + digits;
  if (parts.length > 1 && parts[1].replace(/\D/g, "")) { link += "," + parts[1].replace(/\D/g, ""); }
  return link;
}

function buildSignatureHtml(person) {
  var gray = "#6A7071";
  var text = "#333333";
  var font = "font-family:Arial,Helvetica,sans-serif;";
  var titleLine = person.title ? '<span style="color:' + gray + ';">' + escapeHtml(person.title) + "</span><br>" : "";
  var addressLines = (person.address || []).map(function (line) { return "<br>" + escapeHtml(line); }).join("");
  return (
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="470" style="width:470px;border-collapse:collapse;">' +
      "<tr>" +
        '<td width="150" valign="middle" style="padding:0 16px 0 0;">' +
          '<a href="https://323staffingsolutions.com" style="text-decoration:none;">' +
            '<img src="' + IMAGE_BASE + '/323-logo.png" width="150" height="62" alt="323 Staffing Solutions" style="display:block;border:0;width:150px;height:62px;">' +
          "</a>" +
        "</td>" +
        '<td valign="middle" style="padding:2px 0 2px 16px;border-left:1px solid #C9CCCD;' + font + "font-size:10pt;line-height:14.5pt;color:" + text + ';">' +
          '<span style="font-size:11.5pt;font-weight:bold;color:' + text + ';">' + escapeHtml(person.name) + "</span><br>" +
          titleLine +
          'Office: <a href="' + telLink(person.phone) + '" style="color:' + text + ';text-decoration:none;">' + escapeHtml(person.phone) + "</a><br>" +
          '<a href="https://323staffingsolutions.com" style="color:' + text + ';text-decoration:none;">323staffingsolutions.com</a>' +
          addressLines +
        "</td>" +
      "</tr>" +
      "<tr>" +
        '<td colspan="2" style="padding:11px 0 0 0;font-size:0;line-height:0;">' +
          '<img src="' + IMAGE_BASE + '/323-tagline-strip.png" width="470" height="48" alt="Valuing People | Building Futures" style="display:block;border:0;width:470px;height:48px;">' +
        "</td>" +
      "</tr>" +
    "</table>"
  );
}

function currentPlatform() {
  try {
    if (Office.context.platform) { return String(Office.context.platform); }
  } catch (e) { /* fall through */ }
  try {
    if (Office.context.diagnostics && Office.context.diagnostics.platform) { return String(Office.context.diagnostics.platform); }
  } catch (e) { /* fall through */ }
  return "";
}

function onNewMessageComposeHandler(event) {
  var done = function () { try { event.completed(); } catch (e) { /* ignore */ } };
  try {
    // Outlook on the web and desktop already add the signature from the mailbox settings.
    if (DESKTOP_PLATFORMS.indexOf(currentPlatform()) !== -1) { done(); return; }

    var email = String(Office.context.mailbox.userProfile.emailAddress || "").toLowerCase();
    var person = STAFF[email];
    if (!person) { done(); return; }

    Office.context.mailbox.item.body.setSignatureAsync(buildSignatureHtml(person), { coercionType: Office.CoercionType.Html }, function () {
      done();
    });
  } catch (e) {
    done();
  }
}

// Make the handler findable on every platform.
if (typeof window !== "undefined") { window.onNewMessageComposeHandler = onNewMessageComposeHandler; }
Office.onReady(function () {
  if (Office.actions && typeof Office.actions.associate === "function") {
    Office.actions.associate("onNewMessageComposeHandler", onNewMessageComposeHandler);
  }
});
