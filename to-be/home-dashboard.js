(() => {
  // Early February 2027 demo. Monetary values in the risk model are in thousands of rubles.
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
  // Label, used year-to-date, annual limit, portion in February.
  const limits = [
    ['Прямые потери',350,5000,18],
    ['Косвенные потери',270,3000,12],
    ['Кредитные потери',100,2000,6]
  ];
  const reports = {
    2027:{
      actual:[160,150,130,100,70,50,40,20],
      forecast:[2650,2150,1530,990,840,690,200,150],
      attention:[
        [0,'Лимит под угрозой','Рост прогноза',5],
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
  limitList.innerHTML=limits.map(([label,used,total,month])=>{
    const percent=Math.round(100*used/total);
    return `<article><div><h3>${label}</h3>
      <div class="rd-amount"><b>${number(used*1000)} ₽</b><span>из ${number(total*1000)}</span></div>
      <p>${number(month*1000)} ₽ за февраль</p></div>
      <svg viewBox="0 0 92 92" role="img" aria-label="Использовано ${percent}%">
        <circle cx="46" cy="46" r="41" fill="none" stroke="#d1fcdf" stroke-width="10"/>
        <circle cx="46" cy="46" r="41" fill="none" stroke="#32d583" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.max(.1,percent-3.88)} 100" transform="rotate(-83 46 46)"/>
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
    // Each sector has the same 174px outer radius and 75px inner radius.
    // The limit, forecast and fact share one radial scale within that sector.
    const inner=75,outer=174;
    const slices=forecast.map((value,i)=>{
      const [ink,shade]=value>budget[i]?['#fde4e1','#fff4f3']:value>=budget[i]*.75?['#fff1c9','#fffbec']:['#d1faec','#edfdf8'];
      const a=i*Math.PI/4,b=(i+1)*Math.PI/4;
      const scale=Math.max(budget[i],value,actual[i]);
      const radius=x=>inner+(outer-inner)*x/scale;
      const fact=Math.min(outer-1.6,radius(actual[i]));
      return `<g><title>${objects[i]} · Факт ${amount(actual[i])} · Лимит ${amount(budget[i])} · Прогноз ${amount(value)}</title>
        <path d="${arc(outer,a,b,inner)}" fill="${shade}"/>
        <path d="${arc(radius(value),a,b,inner)}" fill="${ink}"/>
        <path d="${arc(radius(budget[i]),a,b)}" stroke="#fff" stroke-opacity=".58" stroke-width="1" fill="none"/>
        <path d="${arc(fact,a,b)}" stroke="#54656f" stroke-opacity=".28" stroke-width=".9" stroke-dasharray="2.5 3" fill="none"/>
      </g>`;
    }).join('');
    const separators=forecast.map((_,i)=>`M${point(inner,i*Math.PI/4)} L${point(outer,i*Math.PI/4)}`).join(' ');
    return `<div class="home-risk-wheel"><div class="rd-figure">
      <svg viewBox="0 0 380 380" role="img" aria-label="Прогноз потерь по объектам — ${amount(sum(forecast))}">
        ${slices}
        <path d="${separators}" fill="none" stroke="#fff" stroke-width="2.5"/>
        <text x="190" y="185" text-anchor="middle" fill="#677179" font-size="12">Прогноз</text>
        <text x="190" y="204" text-anchor="middle" fill="#24292e" font-size="15" font-weight="600">${amount(sum(forecast))}</text>
      </svg>
      ${objects.map((label,i)=>`<div class="rd-label"><span aria-hidden="true">${icons[i]}</span>${label}<small>${i<4 ? `Прогноз · <b>${amount(forecast[i])}</b>` : `<b>${amount(forecast[i])}</b> · Прогноз`}</small></div>`).join('')}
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
  const scrim=document.getElementById('scrim');
  const status=document.getElementById('rd-status');
  const observer=new IntersectionObserver(([entry])=>{
    if(entry.intersectionRatio>=.95 && active().value==='2027' && scrim.hidden && armed){
      hint.hidden=false;
      observer.disconnect();
    }
  },{threshold:[.95]});
  let armed=false;
  function dismiss(){
    armed=false;
    observer.disconnect();
    hint.hidden=true;
  }
  function showWhenVisible(){
    dismiss();
    if(active().value==='2027' && scrim.hidden){
      armed=true;
      observer.observe(picker);
    }
  }
  function closeHint(){
    dismiss();
    active().focus({preventScroll:true});
  }
  hint.querySelector('button').addEventListener('click',closeHint);
  document.querySelector('.rd-switch').addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!hint.hidden)closeHint();
  });
  picker.addEventListener('change',()=>{
    const year=active().value;
    render(year);
    showWhenVisible();
    status.textContent='Объекты управления рисками за '+year+' год';
  });
  picker.querySelector('[value="2027"]').checked=true;
  render('2027');
  showWhenVisible();
  new MutationObserver(showWhenVisible).observe(scrim,{attributes:true,attributeFilter:['hidden']});
})();
