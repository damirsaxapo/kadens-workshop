document.querySelectorAll('.pack-book').forEach(button => {
  const cells = button.closest('tr').cells;
  const name = cells[0].textContent;
  button.setAttribute('aria-label', 'Выбрать ТО «' + name + '»');
  button.addEventListener('click', () => openRequest('ТО «' + name + '»',
    cells[1].textContent + '\n' + cells[2].textContent + ' · ' + cells[3].textContent + ' · Детали и расходники отдельно.'));
});
