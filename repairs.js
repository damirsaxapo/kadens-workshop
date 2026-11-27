const jobsByPart = {
  wheels: [['Правка восьмёрки колеса','от 900 ₽','30–45 мин'],['Обслуживание втулки','от 1 400 ₽','40–60 мин'],['Замена камеры','от 450 ₽','15–25 мин']],
  brakes: [['Прокачка одного тормоза','от 1 200 ₽','30–45 мин'],['Замена колодок на одном колесе','от 550 ₽','20–30 мин']],
  gears: [['Настройка переключателя','от 700 ₽','20–30 мин'],['Замена цепи','от 600 ₽','15–25 мин']]
};
function showJobs(part) {
  document.querySelectorAll('[data-part]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.part === part));
  });
  const list = document.querySelector('#job-list');
  list.replaceChildren();
  for (const [job, cost, duration] of jobsByPart[part]) {
    const row = document.createElement('div');
    const name = document.createElement('strong');
    const terms = document.createElement('span');
    const book = document.createElement('button');
    name.textContent = job;
    terms.textContent = cost + ' · ' + duration;
    book.textContent = 'Записаться';
    book.setAttribute('aria-label', 'Записаться — ' + job);
    book.addEventListener('click', () => openRequest(job, terms.textContent + '\nДетали и расходники отдельно.'));
    row.append(name, terms, book);
    list.append(row);
  }
}
document.querySelectorAll('[data-part]').forEach(button =>
  button.addEventListener('click', () => showJobs(button.dataset.part))
);

const requestedPart = new URLSearchParams(location.search).get('part');
showJobs(Object.hasOwn(jobsByPart, requestedPart) ? requestedPart : 'wheels');
