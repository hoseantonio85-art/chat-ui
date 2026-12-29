(() => {
  // Fixed January 2027 demo. Monetary values in the risk model are in thousands of rubles.
  const objects = ["Процессы и контроль", "Персонал и культура", "Законы и регуляторы", "Клиенты и продукты", "Проекты и изменения", "Внешняя среда", "Партнёры и поставки", "ИТ и непрерывность"];
  const icons = [
  "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#64717a\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18\"/></svg>",
  "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#64717a\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 21h18M5 21V10l7-5v16m0-16 7 3v13M8 12v2m0 3v1m7-7v2m0 3v1\"/></svg>",
  "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#64717a\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m12 3 8 4v10l-8 4-8-4V7zM4 7l8 4 8-4m-8 4v10\"/></svg>",
  "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#64717a\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"10\" cy=\"10\" r=\"6\"/><path d=\"m14 14 6 6\"/></svg>",
  "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#64717a\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"10\" cy=\"8\" r=\"3\"/><path d=\"M4 19v-2a6 6 0 0 1 12 0v2M17 5a3 3 0 0 1 0 6m1 3a5 5 0 0 1 2 5\"/></svg>",
  "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#64717a\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 15 5 19m2-6 4-6c2-3 5-4 9-4 0 4-1 7-4 9l-6 4-3-3zm2 3-1 5 5-4m-6-4-4 1 4-5\"/><circle cx=\"15\" cy=\"9\" r=\"2\"/></svg>",
  "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#64717a\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 4h12l3 3v13H4V4zM8 4v7h8V4M8 20v-5h8v5\"/></svg>",
  "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#64717a\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 17h12v4H6zM9 17v-3c0-2-2-3-2-6a5 5 0 0 1 10 0c0 3-2 4-2 6v3\"/></svg>"
];
  const limits = [
    ['Прямые потери',2500,5000,'#ffb41b','#fff1c9'],
    ['Косвенные потери',2550,3000,'#f56e65','#fce4e1'],
    ['Кредитные потери',980,2000,'#2acf83','#d6f9e6']
  ];
  const reports = {
    2027:{
      actual:[1320,1520,1050,720,440,280,380,320],
      forecast:[2360,2010,1540,1080,780,520,490,420],
      attention:[
        [0,'Лимит под угрозой','Высокая утилизация',5],
        [1,'Высокие риски без мер защиты','Открытые угрозы',2],
        [2,'Прогноз потерь превышает лимит','Рост потерь',3]
      ],
      other:[0,1,2,3,4,5,6,7,8,9]
    },
    2026:{
      actual:[2740,2310,1790,1210,950,800,670,530],
      forecast:[2930,2540,1970,1370,1010,850,680,550],
      attention:[
        [0,'Лимит потерь превышен','Превышение лимита',6],
        [3,'Лимит по объекту исчерпан','Высокая утилизация',3],
        [4,'Не завершены меры по снижению рисков','Просроченные меры',4]
      ],
      other:[0,2,4,5,6,7,8,9]
    }
  };
  const outside=[
    [7,'Недоступность внутренних сервисов'],[6,'Задержка поставки оборудования'],
    [3,'Ошибки при оформлении продуктов'],[4,'Смещение сроков запуска проектов'],
    [2,'Несвоевременное обновление регламентов'],[1,'Ошибки при передаче дел'],
    [0,'Повторная обработка операций'],[5,'Нарушение работы внешних каналов'],
    [7,'Сбой резервного копирования'],[6,'Нарушение сроков исполнения договора']
  ];
  const budget=[2000,1900,1500,1200,1100,900,750,650];
  const sum = values => values.reduce((a,b)=>a+b,0);
  const number = value => value.toLocaleString('ru-RU',{maximumFractionDigits:2});
  const amount = value => number(value/1000)+' млн ₽';
  const limitList=document.querySelector('.rd-limit-list');
  limitList.innerHTML=limits.map(([label,used,total,color,track])=>{
    const percent=Math.round(100*used/total);
    return `<article><div><h3>${label}</h3>
      <div class="rd-amount"><b>${number(used*1000)} ₽</b><span>из ${number(total*1000)}</span></div>
      <p>${number(used*1000)} ₽ за январь</p></div>
      <svg viewBox="0 0 92 92" role="img" aria-label="Использовано ${percent}%">
        <circle cx="46" cy="46" r="41" fill="none" stroke="${track}" stroke-width="9"/>
        <circle cx="46" cy="46" r="41" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" pathLength="100" stroke-dasharray="${percent} 100" transform="rotate(-90 46 46)"/>
        <text x="46" y="52" text-anchor="middle" fill="#343a3f" font-size="16">${percent}%</text>
      </svg></article>`;
  }).join('');

  const point=(r,a)=>[190+r*Math.sin(a),190-r*Math.cos(a)].join(' ');
  function arc(r,a,b,inner){
    const curve=`M${point(r,a)} A${r} ${r} 0 0 1 ${point(r,b)}`;
    return inner ? curve+` L${point(inner,b)} A${inner} ${inner} 0 0 0 ${point(inner,a)} Z` : curve;
  }
  function chart(report){
    const {actual,forecast}=report;
    const slices=forecast.map((value,i)=>{
      const [ink,shade]=value>budget[i]?['#f5a99f','#fff2ef']:value>=budget[i]*.75?['#f7cd60','#fffae9']:['#7de4c8','#ebfbf6'];
      const a=i*Math.PI/4+.009,b=(i+1)*Math.PI/4-.009;
      const radius=x=>76+72*x/budget[i];
      return `<g><title>${objects[i]} · Факт ${amount(actual[i])} · Лимит ${amount(budget[i])} · Прогноз ${amount(value)}</title>
        <path d="${arc(radius(budget[i]),a,b,76)}" fill="${shade}"/>
        <path d="${arc(radius(value),a,b,76)}" fill="${ink}" fill-opacity=".29"/>
        <path d="${arc(radius(budget[i]),a,b)}" stroke="${ink}" stroke-opacity=".85" fill="none"/>
        <path d="${arc(radius(actual[i]),a,b)}" stroke="#64717b" stroke-opacity=".6" stroke-dasharray="3 3" fill="none"/></g>`;
    }).join('');
    return `<div class="home-risk-wheel"><div class="rd-figure">
      <svg viewBox="0 0 380 380" role="img" aria-label="Прогноз потерь по объектам — ${amount(sum(forecast))}">
        ${slices}
        <text x="190" y="185" text-anchor="middle" fill="#677179" font-size="14">Прогноз</text>
        <text x="190" y="206" text-anchor="middle" fill="#24292e" font-size="16" font-weight="600">${amount(sum(forecast))}</text>
      </svg>
      ${objects.map((label,i)=>`<div class="rd-label"><span aria-hidden="true">${icons[i]}</span>${label}<small>Прогноз · <b>${amount(forecast[i])}</b></small></div>`).join('')}
    </div><div class="rd-legend"><span>Факт</span><span>Лимит</span><span>Прогноз</span></div></div>`;
  }
  const grid=document.getElementById('rd-grid');
  function render(year){
    const report=reports[year], {actual,forecast,attention,other}=report;
    const pct=Math.round(sum(actual)*100/sum(budget));
    const totalAttention=sum(attention.map(([i])=>forecast[i]));
    grid.innerHTML=chart(report)+`<div class="home-risk-right">
      <div class="home-kpis">
        <article><div>Факт потерь <span class="home-percent ${pct>100?'over':''}">${pct}%</span></div>
          <div class="home-kpi-value"><strong>${number(sum(actual)/1000)} <small>млн ₽</small></strong><span title="Лимит">${amount(sum(budget))}</span></div></article>
        <article><div class="home-forecast-label">Прогноз потерь
          <button type="button" class="rd-info" aria-label="Как рассчитан прогноз" aria-describedby="rd-forecast-info">
            <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M8 7v4M8 4.5V6" stroke-width="1.5"/></svg>
          </button><span id="rd-forecast-info" role="tooltip">Сумма прогнозов по всем объектам управления за ${year} год.</span></div>
          <div class="home-kpi-value home-forecast"><strong>${number(sum(forecast)/1000)} <small>млн ₽</small></strong></div></article>
      </div>
      <article class="home-attention"><h3>Риски в зоне внимания<sup>${attention.length}</sup><span title="Прогноз потерь по объектам в зоне внимания">· &nbsp; ${amount(totalAttention)}</span></h3>
      ${attention.map(([i,title,tag,count])=>`<div class="home-attention-card">
        <small>${objects[i]}</small><strong>${title}</strong>
        <div class="home-losses"><span>Факт потерь <b>${amount(actual[i])}</b></span><span>Прогноз потерь <b>${amount(forecast[i])}</b></span></div>
        <div class="home-attention-tags"><span>${tag}</span><span>${count} ${count<5?'риска':'рисков'}</span></div>
      </div>`).join('')}</article>
      <details class="rd-more"><summary>Риски вне зоны внимания<sup>${other.length}</sup><svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="#59646c" stroke-width="1.5"/></svg></summary>
        <ul>${other.map(idx=>`<li><small>${objects[outside[idx][0]]}</small>${outside[idx][1]}</li>`).join('')}</ul>
      </details></div>`;
  }
  const hint=document.getElementById('rd-hint');
  const picker=document.querySelector('.rd-years');
  const active=()=>picker.querySelector(':checked');
  const key='norm:tobe:annual-summary:2026';
  let dismissed=false;
  try { dismissed=localStorage.getItem(key)==='seen'; } catch {}
  const observer=new IntersectionObserver(([entry])=>{
    if(entry.intersectionRatio>=.95 && !dismissed && document.getElementById('scrim').hidden){
      hint.hidden=false;
      observer.disconnect();
    }
  },{threshold:[.95]});
  function watch(){
    if(!dismissed && hint.hidden){
      observer.disconnect();
      observer.observe(picker);
    }
  }
  function dismiss(){
    dismissed=true;
    hint.hidden=true;
    observer.disconnect();
    try { localStorage.setItem(key,'seen'); } catch {}
  }
  hint.querySelector('button').addEventListener('click',()=>{
    dismiss();
    active().focus({preventScroll:true});
  });
  document.querySelector('.rd-switch').addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!hint.hidden){
      dismiss();
      active().focus({preventScroll:true});
    }
  });
  picker.addEventListener('change',()=>{
    dismiss();
    render(active().value);
    document.getElementById('rd-status').textContent='Объекты управления рисками за '+active().value+' год';
  });
  picker.querySelector('[value="2027"]').checked=true;
  render('2027');
  watch();
  new MutationObserver(watch).observe(document.getElementById('scrim'),{attributes:true,attributeFilter:['hidden']});
})();
