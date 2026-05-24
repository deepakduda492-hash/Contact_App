const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const searchInput = document.getElementById('search');
const contactsList = document.getElementById('contacts-list');
const contactCount = document.getElementById('contact-count');
const favoriteInput = document.getElementById('favorite');

let contacts = [];
let filteredContacts = [];

function generateId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function loadContacts() {
  const saved = localStorage.getItem('contactBookContacts');
  contacts = saved ? JSON.parse(saved) : [];
  contacts = contacts.map((contact) => ({
    id: contact.id || generateId(),
    favorite: Boolean(contact.favorite),
    name: contact.name || '',
    phone: contact.phone || '',
    email: contact.email || '',
  }));
  filteredContacts = [...contacts];
}

function saveContacts() {
  localStorage.setItem('contactBookContacts', JSON.stringify(contacts));
}

function renderContacts(list) {
  contactsList.innerHTML = '';

  if (list.length === 0) {
    contactsList.innerHTML = '<p class="no-contacts">No contacts found. Add one to get started.</p>';
    contactCount.textContent = '0 contacts stored.';
    return;
  }

  contactCount.textContent = `${list.length} ${list.length === 1 ? 'contact' : 'contacts'} found.`;

  list.forEach((contact, index) => {
    const item = document.createElement('div');
    item.className = 'contact-card';

    const details = document.createElement('div');
    details.className = 'contact-details';

    const header = document.createElement('div');
    header.className = 'contact-header';

    const name = document.createElement('p');
    name.className = 'contact-name';
    name.textContent = contact.name;
    header.appendChild(name);

    if (contact.favorite) {
      const badge = document.createElement('span');
      badge.className = 'favorite-badge';
      badge.textContent = '★ Favorite';
      header.appendChild(badge);
    }

    const info = document.createElement('p');
    info.className = 'contact-info';
    const emailText = contact.email ? `Email: ${contact.email}` : 'Email: not provided';
    info.innerHTML = `Phone: ${contact.phone}<br>${emailText}`;

    details.appendChild(header);
    details.appendChild(info);

    const actions = document.createElement('div');
    actions.className = 'contact-actions';

    const favoriteToggle = document.createElement('button');
    favoriteToggle.className = 'favorite-button';
    favoriteToggle.textContent = contact.favorite ? 'Unfavorite' : 'Favorite';
    favoriteToggle.addEventListener('click', () => toggleFavorite(contact.id));

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => deleteContact(contact.id));

    actions.appendChild(favoriteToggle);
    actions.appendChild(deleteButton);
    item.appendChild(details);
    item.appendChild(actions);
    contactsList.appendChild(item);
  });
}

function addContact(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();
  const email = emailInput.value.trim();

  if (!name || !phone) {
    alert('Name and phone number are required.');
    return;
  }

  if (!isValidPhone(phone)) {
    alert('Please enter a valid 10-digit phone number.');
    phoneInput.focus();
    return;
  }

  const favorite = favoriteInput.checked;
  const newContact = { id: generateId(), name, phone, email, favorite };
  contacts.push(newContact);
  saveContacts();
  searchContacts();
  form.reset();
  nameInput.focus();
}

function isValidPhone(phone) {
  return /^\d{10}$/.test(phone);
}

function deleteContact(id) {
  const contactIndex = contacts.findIndex((contact) => contact.id === id);

  if (contactIndex !== -1) {
    contacts.splice(contactIndex, 1);
    saveContacts();
    searchContacts();
  }
}

function toggleFavorite(id) {
  const contact = contacts.find((entry) => entry.id === id);
  if (!contact) return;
  contact.favorite = !contact.favorite;
  saveContacts();
  searchContacts();
}

function searchContacts() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    filteredContacts = [...contacts];
  } else {
    filteredContacts = contacts.filter((contact) =>
      contact.name.toLowerCase().includes(query)
    );
  }

  filteredContacts = [...filteredContacts].sort((a, b) => Number(b.favorite) - Number(a.favorite));
  renderContacts(filteredContacts);
}

form.addEventListener('submit', addContact);
searchInput.addEventListener('input', searchContacts);

loadContacts();
renderContacts(filteredContacts);
