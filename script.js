const experience = document.getElementById('experience');
const openButton = document.getElementById('open-invite');
const invitation = document.getElementById('invitation');
const rsvpDialog = document.getElementById('rsvp-dialog');
const toast = document.getElementById('toast');
let toastTimer;

function openInvitation() {
  experience.classList.add('is-open');
  invitation.setAttribute('aria-hidden', 'false');
  document.title = 'Amina & Zayn — Wedding Invitation';
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

openButton.addEventListener('click', openInvitation);
// Links can point directly to the revealed invitation: append #invite to the URL.
if (window.location.hash === '#invite') openInvitation();

document.getElementById('rsvp-open').addEventListener('click', () => rsvpDialog.showModal());
document.getElementById('share-link').addEventListener('click', async () => {
  const shareUrl = new URL(window.location.href);
  shareUrl.hash = 'invite';
  try {
    await navigator.clipboard.writeText(shareUrl.toString());
    showToast('Invitation link copied. Share it with your guests!');
  } catch {
    window.prompt('Copy this invitation link:', shareUrl.toString());
  }
});
document.getElementById('rsvp-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name')).trim();
  const answer = form.get('answer');
  rsvpDialog.close();
  event.currentTarget.reset();
  showToast(`Thank you, ${name}! Your demo response: ${answer}.`);
});
rsvpDialog.addEventListener('click', event => {
  if (event.target === rsvpDialog) rsvpDialog.close();
});
