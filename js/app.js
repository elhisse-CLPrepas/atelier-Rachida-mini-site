(() => {
  const menuButton = document.querySelector('.menu-button');
  const navigation = document.querySelector('#navigation');
  const form = document.querySelector('#demo-form');
  const status = document.querySelector('#form-status');

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  if (menuButton && navigation) menuButton.addEventListener('click', () => {
    const open = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });

  if (navigation && menuButton) navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));

  if (form && status) form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      status.textContent = 'Veuillez renseigner votre nom et un e-mail valide.';
      form.reportValidity();
      return;
    }
    status.textContent = 'Demande préparée. Le branchement à un service d’envoi reste à configurer.';
  });
})();
