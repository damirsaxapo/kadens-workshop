(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cover = document.querySelector('.ride-cover');

  // Mouse motion gently reframes the campaign photograph. Touch retains the authored crop.
  if (cover) {
    const photo = cover.querySelector('.ride-frame img');
    let frame = 0;
    let x = 0;
    let y = 0;
    function framePhoto() {
      photo.style.setProperty('--pan-x', x + 'px');
      photo.style.setProperty('--pan-y', y + 'px');
      frame = 0;
    }
    function setPan(dx, dy) {
      x = dx;
      y = dy;
      if (!frame) frame = requestAnimationFrame(framePhoto);
    }
    cover.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || reduced.matches || window.innerWidth <= 780) return;
      const bounds = cover.getBoundingClientRect();
      setPan(((event.clientX - bounds.left) / bounds.width - .5) * 13,
        ((event.clientY - bounds.top) / bounds.height - .5) * 9);
    }, {passive:true});
    cover.addEventListener('pointerleave', () => setPan(0, 0));
  }

  const bench = document.querySelector('.bench-console');
  if (bench) {
    const parts = {
      wheels: ['Колёса','Найдём причину биения, проверим натяжение спиц и люфт втулки.','Замена камеры от 450 ₽','atlas-2','Колесо велосипеда на стенде для правки'],
      gears: ['Передачи','Измерим износ цепи, оценим положение переключателя и работу троса.','Замена цепи от 600 ₽','detail','Кассета и задний переключатель велосипеда'],
      brakes: ['Тормоза','Осмотрим колодки, проверим зазор у ротора и ход тормозной ручки.','Замена колодок от 550 ₽','atlas-1','Механик осматривает тормозной суппорт']
    };
    const report = bench.querySelector('.bench-report');
    report.id = 'bench-report';
    const controls = Array.from(bench.querySelectorAll('[data-spot]'), anchor => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = anchor.className;
      button.dataset.spot = anchor.dataset.spot;
      if (anchor.hasAttribute('aria-label')) button.setAttribute('aria-label', anchor.getAttribute('aria-label'));
      button.setAttribute('aria-controls', report.id);
      button.append(...anchor.childNodes);
      anchor.replaceWith(button);
      return button;
    });
    let selected = 'wheels';
    const syncControls = () => controls.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.spot === selected)));
    syncControls();
    controls.forEach(button => button.addEventListener('click', () => {
      const key = button.dataset.spot;
      if (selected === key) return;
      selected = key;
      syncControls();
      const [name, description, price, photoName, alt] = parts[key];
      const photo = report.querySelector('#spot-photo');
      photo.src = 'assets/' + photoName + '.webp';
      photo.alt = alt;
      report.querySelector('#spot-title').textContent = name;
      report.querySelector('#spot-body').textContent = description;
      report.querySelector('#spot-price').textContent = price;
      report.querySelector('#spot-link').href = 'repairs.html?part=' + key + '#rates';
      if (!reduced.matches && report.animate) {
        report.querySelector('.report-body').animate([{opacity:.55,transform:'translateX(7px)'},{opacity:1,transform:'translateX(0)'}],{duration:225,easing:'ease-out'});
      }
    }));
  }

  const picker = document.querySelector('.pack-picker');
  if (picker) {
    const buttons = [...picker.querySelectorAll('[data-ride]')];
    const rows = [...document.querySelectorAll('.pack-table tbody tr')];
    const reasons = [
      '«Старт сезона» подходит для осмотра и базовой настройки после хранения.',
      '«Регулярное ТО» добавляет чистку трансмиссии и правку колёс после частых поездок.',
      '«Полное ТО» включает переборку узлов, состояние которых стоит проверить при большом пробеге.'
    ];
    picker.hidden = false;
    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        rows.forEach((row, number) => row.classList.toggle('selected', number === index));
        picker.querySelector('#pack-advice').textContent = reasons[index];
      });
    });
  }

  const contents = document.querySelector('.reading aside nav');
  if (contents && 'IntersectionObserver' in window) {
    const links = [...contents.querySelectorAll('a[href^="#"]')];
    const sections = links.map(link => document.getElementById(link.hash.slice(1)));
    function highlight() {
      let active = 0;
      sections.forEach((section, index) => {
        if (section.getBoundingClientRect().top <= window.innerHeight * .4) active = index;
      });
      links.forEach((link, index) => {
        if (index === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
    const observer = new IntersectionObserver(highlight, {rootMargin:'-10% 0px -35% 0px'});
    sections.forEach(section => observer.observe(section));
    highlight();
  }
})();
