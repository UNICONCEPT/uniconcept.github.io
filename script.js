function openBooking(packName) {
  const modal = document.getElementById("bookingModal");
  const select = document.getElementById("fFormule");
  if (select && packName) { select.value = packName; }
  modal.style.display = "flex";
}
function closeBooking() { document.getElementById("bookingModal").style.display = "none"; }

function showToast(text) {
  let toast = document.getElementById("uniToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "uniToast";
    toast.style.cssText = "position:fixed;bottom:24px;right:24px;background:#101c30;color:#fff;border-left:5px solid #22c55e;padding:16px 20px;border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,0.3);font-size:15px;z-index:2000;max-width:360px;line-height:1.5;transition:opacity 0.3s;";
    document.body.appendChild(toast);
  }
  toast.innerHTML = text;
  toast.style.opacity = "1";
  toast.style.display = "block";
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { toast.style.opacity = "0"; setTimeout(() => toast.style.display = "none", 300); }, 6000);
}

document.addEventListener("DOMContentLoaded", () => {
  const waLink = "https://" + "wa.me/21655637833";
  const waHeader = document.getElementById("waHeader");
  if (waHeader) { waHeader.href = waLink; }

  const form = document.getElementById("autoForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ref = "UNI-" + Math.floor(100000 + Math.random() * 900000);
    const profil = document.getElementById("fProfil").value;
    const option = document.getElementById("fOption").value;
    const details = document.getElementById("fDetails").value.trim();

    const msg = [
      "DEMANDE VALIDÉE — " + ref,
      "Départ : " + document.getElementById("fDepart").value,
      "Destination : " + document.getElementById("fDestination").value,
      "Formule : " + document.getElementById("fFormule").value,
      "Chargement : " + document.getElementById("fChargement").value,
      "Date : " + document.getElementById("fDate").value,
      "Créneau : " + document.getElementById("fHoraire").value,
      option ? "Option : " + option : null,
      "Client : " + document.getElementById("fNom").value.trim() + (profil ? " (" + profil + ")" : ""),
      "Tél : " + document.getElementById("fTel").value.trim(),
      details ? "Détails : " + details : null
    ].filter(Boolean).join("\n");

    closeBooking();
    showToast("✅ <strong>Demande validée (" + ref + ")</strong><br>Votre demande est confirmée. Transmission WhatsApp en cours...");

    const fullUrl = waLink + "?text=" + encodeURIComponent(msg);
    setTimeout(() => { window.open(fullUrl, "_blank"); }, 400);
  });
});
