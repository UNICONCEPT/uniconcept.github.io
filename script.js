function openBooking(packName) {
  const modal = document.getElementById("bookingModal");
  const select = document.getElementById("fFormule");
  if (select && packName) { select.value = packName; }
  modal.style.display = "flex";
}
function closeBooking() { document.getElementById("bookingModal").style.display = "none"; }
document.addEventListener("DOMContentLoaded", () => {
  const waLink = "https://" + "wa.me/21655637833";
  const waHeader = document.getElementById("waHeader");
  if (waHeader) { waHeader.href = waLink; }
  const form = document.getElementById("autoForm");
  const ticket = document.getElementById("autoTicket");
  const recapBox = document.getElementById("autoRecap");
  const waDirect = document.getElementById("waDirect");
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
    recapBox.textContent = msg;
    ticket.style.display = "block";
    const fullUrl = waLink + "?text=" + encodeURIComponent(msg);
    waDirect.href = fullUrl;
    ticket.scrollIntoView({ behavior: "smooth" });
    window.open(fullUrl, "_blank");
  });
});
