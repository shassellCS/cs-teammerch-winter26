/*
 * Team password screen.
 * This keeps casual visitors out. It isn't real security: the check runs in the browser.
 * To change the password, replace PASSWORD_HASH with the SHA-256 hash of the new password
 * (lowercase, no spaces at the ends). Ask Claude, or use any online "SHA-256 generator".
 */
(function () {
  var PASSWORD_HASH = "71536ec7b375136da0ab5de262a4fb0ccc36ceb12ee9272f82a3aaabbe0172f2";
  var KEY = "cs-merch-unlocked";

  var gate = document.getElementById("gate");
  var form = document.getElementById("gate-form");
  var input = document.getElementById("gate-pw");
  var error = document.getElementById("gate-error");

  function unlock() {
    document.body.classList.remove("locked");
    gate.remove();
    window.startCatalogue();
  }

  function sha256(text) {
    var data = new TextEncoder().encode(text);
    return crypto.subtle.digest("SHA-256", data).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ("0" + b.toString(16)).slice(-2);
      }).join("");
    });
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === PASSWORD_HASH) { unlock(); return; }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    error.hidden = true;
    sha256(input.value.trim().toLowerCase()).then(function (hash) {
      if (hash === PASSWORD_HASH) {
        try { localStorage.setItem(KEY, hash); } catch (e) {}
        unlock();
      } else {
        error.hidden = false;
        input.select();
      }
    });
  });
})();
