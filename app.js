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

