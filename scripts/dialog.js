const saveButton = document.querySelector('.save-button');
const saveDialog = document.querySelector('#save-dialog');

saveButton.addEventListener('click', () => saveDialog.showModal());

document.querySelectorAll('.card__icon-button').forEach((button) => {
  const icon = button.querySelector('.like-icon');
  const updatePressed = () => {
    button.setAttribute('aria-pressed', String(icon.classList.contains('is-liked')));
  };
  new MutationObserver(updatePressed).observe(icon, {
    attributes: true,
    attributeFilter: ['class'],
  });
});
