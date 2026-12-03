const templates = [
  {id:'noor',name:'Noor',category:'romantic',description:'Lantern light · Modern heirloom',price:'Free demo',symbol:'✧',kind:'Luminous',bg:'#1b3029',glow:'#d9af6250',object:'#254035',ink:'#f6edda',ornament:'#d8bd7a',highlight:'#dbbd79'},
  {id:'garden',name:'The Garden',category:'romantic',description:'Wild blooms · Garden party',price:'Free demo',symbol:'❀',kind:'Botanical',bg:'#d6ddc8',glow:'#f5e5bb',object:'#f6f1e2',ink:'#536248',ornament:'#879276',highlight:'#b07c5f'},
  {id:'celeste',name:'Celeste',category:'classic',description:'Starlit skies · Evening elegance',price:'Free demo',symbol:'☾',kind:'Celestial',bg:'#25324c',glow:'#a7c7e355',object:'#eef0ed',ink:'#35415a',ornament:'#8393ae',highlight:'#a77e62'},
  {id:'terracotta',name:'Soleil',category:'romantic',description:'Sun-warmed hues · Intimate vows',price:'Free demo',symbol:'☼',kind:'Sun-kissed',bg:'#d8a180',glow:'#f5d09c',object:'#f5e8d4',ink:'#704c3e',ornament:'#bd8964',highlight:'#a5634c'},
  {id:'minimal',name:'Forma',category:'modern',description:'Quiet details · Modern romance',price:'Free demo',symbol:'◯',kind:'Minimal',bg:'#e5dfd1',glow:'#fff7dd',object:'#f8f6ef',ink:'#474941',ornament:'#b8b29e',highlight:'#a77d54'},
  {id:'royal',name:'The Blue Hour',category:'classic',description:'Midnight blue · Golden details',price:'Free demo',symbol:'✦',kind:'Regal',bg:'#1d3551',glow:'#b8c5dd55',object:'#f2eee2',ink:'#35465b',ornament:'#a6a17f',highlight:'#a88450'}
];
const grid = document.getElementById('template-grid');
const marketplace = document.getElementById('marketplace');
const invitePage = document.getElementById('invite-page');
const guestExperience = document.getElementById('guest-experience');
const toast = document.getElementById('toast');
const rsvpDialog = document.getElementById('rsvp-dialog');
let activeTemplate = null;
let toastTimer;

function renderCards(filter='all') {
  const shown = templates.filter(t => filter === 'all' || t.category === filter);
  grid.replaceChildren(...shown.map((t, index) => {
    const card = document.createElement('article');
    card.className = 'template-card';
    card.style.animationDelay = `${index * 65}ms`;
    card.innerHTML = `<div class="template-art" style="--card-bg:${t.bg};--glow:${t.glow};--object-bg:${t.object};--object-ink:${t.ink};--ornament:${t.ornament};--highlight:${t.highlight}"><span class="art-glow"></span><div class="art-object"><span class="art-kicker">THE WEDDING OF</span><span class="art-names">Amara <i>&amp;</i><br>Julian</span><span class="art-rule"></span><span class="art-date">OCTOBER 18 · 2026</span><span class="art-emblem">${t.symbol}</span></div><span class="art-type">${t.kind}</span></div><div class="template-meta"><div><h3>${t.name}</h3><p>${t.description}</p></div><span class="template-price">${t.price}</span></div><div class="card-actions"><button class="card-button" data-action="preview" data-id="${t.id}">Preview design</button><button class="card-button primary" data-action="personalize" data-id="${t.id}">Personalize ↗</button></div>`;
    return card;
  }));
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}
function fillGuestInvite(data) {
  const template = templates.find(t => t.id === data.template) || templates[0];
  activeTemplate = template;
  guestExperience.className = `guest-experience theme-${template.id}`;
  document.getElementById('guest-symbol').textContent = template.symbol;
  document.getElementById('guest-name-one').textContent = data.one || 'Amara';
  document.getElementById('guest-name-two').textContent = data.two || 'Julian';
  document.getElementById('guest-date').textContent = data.date || 'Sunday · October 18, 2026';
  document.getElementById('guest-venue').replaceChildren(document.createTextNode(data.venue || 'The Garden Pavilion'), document.createElement('br'));
  const venueLine = document.createElement('small');
  venueLine.textContent = data.location || '12 Crescent Lane · London';
  document.getElementById('guest-venue').append(venueLine);
  document.getElementById('guest-time').textContent = data.time || 'Ceremony at 4:30 in the afternoon';
  document.title = `${data.one || 'Amara'} & ${data.two || 'Julian'} — Wedding Invitation`;
  if (data.open) openGuestInvite();
}
function openGuestInvite() {
  guestExperience.classList.add('open');
}
function makeInviteUrl(data, open=true) {
  const url = new URL(window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('invite', '1');
  url.searchParams.set('template', data.template || activeTemplate?.id || 'noor');
  url.searchParams.set('one', data.one || 'Amara');
  url.searchParams.set('two', data.two || 'Julian');
  url.searchParams.set('date', data.date || 'Sunday · October 18, 2026');
  url.searchParams.set('venue', data.venue || 'The Garden Pavilion');
  url.searchParams.set('location', data.location || '12 Crescent Lane · London');
  url.searchParams.set('time', data.time || 'Ceremony at 4:30 in the afternoon');
  if (open) url.searchParams.set('open', '1');
  return url.toString();
}
function launchInvite(template, open=false) {
  const data = {template:template.id,one:'Amara',two:'Julian',date:'Sunday · October 18, 2026',venue:'The Garden Pavilion',location:'12 Crescent Lane · London',time:'Ceremony at 4:30 in the afternoon',open};
  history.pushState({}, '', makeInviteUrl(data, open));
  marketplace.hidden = true;
  invitePage.hidden = false;
  fillGuestInvite(data);
  window.scrollTo(0, 0);
}

grid.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const template = templates.find(t => t.id === button.dataset.id);
  launchInvite(template, button.dataset.action === 'preview');
});
document.querySelector('.filter-row').addEventListener('click', event => {
  const button = event.target.closest('.filter-chip');
  if (!button) return;
  document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('active', chip === button));
  renderCards(button.dataset.filter);
});
document.getElementById('open-invite').addEventListener('click', openGuestInvite);
document.getElementById('share-link').addEventListener('click', async () => {
  const params = new URLSearchParams(window.location.search);
  const data = Object.fromEntries(params.entries());
  const url = makeInviteUrl({template:activeTemplate?.id,one:data.one,two:data.two,date:data.date,venue:data.venue,location:data.location,time:data.time}, true);
  try { await navigator.clipboard.writeText(url); showToast('Invitation link copied — ready to share!'); }
  catch { window.prompt('Copy your invitation link:', url); }
});
document.getElementById('rsvp-open').addEventListener('click', () => rsvpDialog.showModal());
document.getElementById('close-rsvp').addEventListener('click', () => rsvpDialog.close());
document.getElementById('rsvp-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name')).trim();
  const answer = form.get('answer');
  rsvpDialog.close();
  event.currentTarget.reset();
  showToast(`Thank you, ${name}! Your demo response: ${answer}.`);
});
rsvpDialog.addEventListener('click', event => { if (event.target === rsvpDialog) rsvpDialog.close(); });
window.addEventListener('popstate', renderRoute);
function renderRoute() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('invite') === '1') {
    marketplace.hidden = true;
    invitePage.hidden = false;
    fillGuestInvite({template:params.get('template'),one:params.get('one'),two:params.get('two'),date:params.get('date'),venue:params.get('venue'),location:params.get('location'),time:params.get('time'),open:params.get('open') === '1'});
  } else {
    invitePage.hidden = true;
    marketplace.hidden = false;
    document.title = 'Gather & Glow — Digital Wedding Invitations';
  }
}
renderCards();
renderRoute();
