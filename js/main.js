const menuButtons = document.querySelectorAll('.menu-toggle');

menuButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const menu = document.getElementById(button.getAttribute('aria-controls'));
    const isOpen = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!isOpen));
    menu.classList.toggle('is-open', !isOpen);
  });
});

const gameSearch = document.getElementById('game-search');

if (gameSearch) {
  const games = document.querySelectorAll('[data-game-search]');
  const message = document.getElementById('search-message');
  const queryFromUrl = new URLSearchParams(window.location.search).get('q') || '';
  gameSearch.value = queryFromUrl;

  function searchGames() {
    const query = gameSearch.value.toLowerCase().trim();
    let visibleGames = 0;

    games.forEach(function (game) {
      const matches = !query || game.dataset.gameSearch.includes(query);
      game.hidden = !matches;
      if (matches) visibleGames += 1;
    });

    if (query && visibleGames === 0) {
      message.textContent = 'No games found. Try another title.';
    } else if (query) {
      message.textContent = visibleGames + ' game result' + (visibleGames === 1 ? '' : 's') + ' found.';
    } else {
      message.textContent = '';
    }
  }

  gameSearch.addEventListener('input', searchGames);
  searchGames();
}

const modal = document.getElementById('game-modal');

if (modal) {
  const modalImage = document.getElementById('modal-image');
  const modalTitle = document.getElementById('modal-title');
  const closeButton = modal.querySelector('.modal-close');

  document.querySelectorAll('[data-modal-image]').forEach(function (button) {
    button.addEventListener('click', function () {
      modalImage.src = button.dataset.modalImage;
      modalImage.alt = button.dataset.modalTitle;
      modalTitle.textContent = button.dataset.modalTitle;
      modal.showModal();
    });
  });

  closeButton.addEventListener('click', function () { modal.close(); });
  modal.addEventListener('click', function (event) {
    if (event.target === modal) modal.close();
  });
}

const form = document.getElementById('suggest-form');

if (form) {
  const message = document.getElementById('message');
  const count = document.getElementById('count');
  const formMessage = document.getElementById('form-message');

  function updateCount() {
    count.textContent = message.value.length + '/300';
  }

  function checkField(input) {
    const field = input.closest('.form-field');
    const valid = input.checkValidity();
    field.classList.toggle('invalid', !valid);
    return valid;
  }

  message.addEventListener('input', updateCount);
  updateCount();

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const inputs = form.querySelectorAll('.form-field input[required]');
    let valid = true;

    inputs.forEach(function (input) {
      if (!checkField(input)) valid = false;
    });

    const consent = document.getElementById('privacy-consent');
    if (!consent.checked) valid = false;

    if (!valid) {
      formMessage.textContent = 'Please complete the required fields and accept the privacy notice.';
      const firstInvalid = form.querySelector('.invalid input, input[required]:invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    formMessage.textContent = 'Thanks! Your suggestion has been received.';
    form.reset();
    form.querySelectorAll('.form-field').forEach(function (field) { field.classList.remove('invalid'); });
    updateCount();
  });

  form.addEventListener('reset', function () {
    formMessage.textContent = '';
    form.querySelectorAll('.form-field').forEach(function (field) { field.classList.remove('invalid'); });
    setTimeout(updateCount, 0);
  });
}
