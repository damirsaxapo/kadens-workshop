const menu = document.querySelector('.menu');
const mobileNav = document.querySelector('#mobile-nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  mobileNav.hidden = !open;
}
menu.addEventListener('click', () => setMenu(mobileNav.hidden));
mobileNav.addEventListener('click', event => { if(event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && !mobileNav.hidden) {setMenu(false); menu.focus();}
});

const programs = {
  season:['Старт сезона','Осмотр после хранения и настройка велосипеда перед первыми поездками.',['Проверить покрышки и колёса','Проверить люфты и затяжку крепежа','Настроить тормоза и переключение']],
  shift:['Чёткая передача','Ищем причину проскоков под нагрузкой и задержек при переключении.',['Измерить износ цепи и кассеты','Проверить трос, рубашку и петух','Выставить ограничители и натяжение']],
  brake:['Свободный накат','Разбираемся, почему колодка касается диска или обода при вращении колеса.',['Проверить посадку колеса','Осмотреть колодки и тормозную поверхность','Отцентровать тормоз и проверить ход ручки']]
};
function selectProgram(button) {
  document.querySelectorAll('.choice button').forEach(item => item.setAttribute('aria-pressed',String(item===button)));
  const [title,description,tasks] = programs[button.dataset.key];
  document.querySelector('#plan').textContent=title;
  document.querySelector('#plan-desc').textContent=description;
  document.querySelector('#tasks').replaceChildren(...tasks.map(text => {
    const item=document.createElement('li'); item.textContent=text; return item;
  }));
}
document.querySelectorAll('.choice button').forEach(button => button.addEventListener('click',()=>selectProgram(button)));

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
document.querySelectorAll('[data-jump-part]').forEach(link =>
  link.addEventListener('click', () => showJobs(link.dataset.jumpPart))
);
showJobs('wheels');
document.querySelectorAll('.pack-book').forEach(button => {
  const cells = button.closest('tr').cells;
  const name = cells[0].textContent;
  button.setAttribute('aria-label', 'Выбрать ТО «' + name + '»');
  button.addEventListener('click', () => openRequest('ТО «' + name + '»',
    cells[1].textContent + '\n' + cells[2].textContent + ' · ' + cells[3].textContent + ' · Детали и расходники отдельно.'));
});
document.querySelector('#symptom-book').addEventListener('click', () => {
  const key = document.querySelector('#symptoms [aria-pressed=true]').dataset.key;
  const symptom = document.querySelector('#symptoms [aria-pressed=true]').textContent;
  openRequest('Осмотр велосипеда · ' + symptom, programs[key][0] + '\n' + programs[key][2].join('\n'));
});
