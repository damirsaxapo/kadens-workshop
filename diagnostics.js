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

document.querySelector('#symptom-book').addEventListener('click', () => {
  const key = document.querySelector('#symptoms [aria-pressed=true]').dataset.key;
  const symptom = document.querySelector('#symptoms [aria-pressed=true]').textContent;
  openRequest('Осмотр велосипеда · ' + symptom, programs[key][0] + '\n' + programs[key][2].join('\n'));
});
