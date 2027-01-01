const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const output = path.join(process.env.RUNNER_TEMP || process.cwd(), 'qa-vnd');
require('node:fs').mkdirSync(output, {recursive:true});
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({viewport:{width:1728,height:1100}});
  page.setDefaultTimeout(15000);
  const origin = process.env.VND_BASE_URL || 'http://127.0.0.1:4410';
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  const open = name => page.getByRole('button',{name,exact:true}).click();
  const closeChat = async () => {await open('Закрыть чат'); await page.getByRole('button',{name:'Закрыть чат',exact:true}).waitFor({state:'hidden'});};
  const welcome = async name => {await open(name); await page.getByText('Здравствуйте! Я помогу проверить ваш ВНД', {exact:false}).waitFor(); await closeChat();};
  try {
    await page.goto(origin+'/vnd/');
    await page.getByRole('button',{name:'Новости',exact:true}).waitFor();
    assert.equal(await page.getByRole('button',{name:'Закрыть чат',exact:true}).count(),0);
    await page.getByRole('textbox',{name:'Запрос помощнику'}).fill('Проверь мой регламент');
    await page.getByRole('textbox',{name:'Запрос помощнику'}).press('Enter');
    await page.getByText('Проверь мой регламент',{exact:true}).waitFor();
    const chatBox=await page.locator('[class*="_chat_"]').first().boundingBox();
    assert.ok(chatBox && Math.abs(chatBox.x-(1728-chatBox.width)/2)<5 && chatBox.width>1200 && chatBox.height>900,JSON.stringify(chatBox));
    const overlay=page.getByRole('dialog',{name:'Чат Норма',exact:true});
    assert.equal(await overlay.evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(36, 40, 43, 0.56)');
    await page.screenshot({path:path.join(output,'centered-chat.png')});
    await closeChat();
    await page.getByRole('textbox',{name:'Запрос помощнику'}).click(); await closeChat();
    await open('Открыть чат'); await closeChat();
    await welcome('Проверить стандарты');
    await open('Новости'); await page.getByRole('dialog',{name:'Новости'}).waitFor();
    await page.keyboard.press('Escape'); await page.getByRole('dialog',{name:'Новости'}).waitFor({state:'hidden'});
    await open('Новости'); await open('Закрыть новости');
    await open('Новости'); await page.locator('.vnd-news-overlay').click({position:{x:10,y:10}});
    await page.getByRole('dialog',{name:'Новости'}).waitFor({state:'hidden'});
    await open('Новости'); await open('Проверка ВНД — перейти в базу знаний');
    await welcome('Поехали!'); await welcome('Проверить ВНД');
    await open('Открыть чат Норма');
    assert.equal(await page.getByText('Здравствуйте! Я помогу проверить ваш ВНД',{exact:false}).count(),0);
    await page.locator('textarea').fill('Проверь мой ВНД');
    await page.locator('textarea').press('Enter');
    await page.getByText('Проверь мой ВНД',{exact:true}).waitFor();
    await closeChat(); await open('Главная'); await open('База знаний');
    await page.screenshot({path:path.join(output,'knowledge.png'),fullPage:true});
    await open('Главная'); await page.screenshot({path:path.join(output,'home.png'),fullPage:true});
    await page.goto(origin+'/vnd/#knowledge');
    await open('Добавить документы в Стандарты');
    const upload=page.getByRole('dialog',{name:'Загрузка документов',exact:true});
    await upload.getByRole('button',{name:'Проверить ВНД',exact:true}).click();
    await page.getByText('Здравствуйте! Я помогу проверить ваш ВНД',{exact:false}).waitFor(); await closeChat();
    const uploadAndReview=async()=>{
      await open('Добавить документы в Стандарты');
      await upload.locator('input[type=file]').setInputFiles({name:'Проверенный регламент.docx',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',buffer:Buffer.from('Demo document')});
      await page.screenshot({path:path.join(output,'upload-documents.png')});
      await upload.getByRole('button',{name:'Отправить на проверку',exact:true}).click();
      await upload.waitFor({state:'hidden'});
      await page.locator('textarea').fill('1');await page.locator('textarea').press('Enter');
    };
    await uploadAndReview();
    await page.getByText('Во вложенном документе выявлены следующие отклонения от групповых требований:',{exact:false}).waitFor();
    const deviations=page.getByRole('table').filter({hasText:'Выявленное отклонение в документе ДЗО'});
    const recommendations=page.getByRole('table').filter({hasText:'Что рекомендуем закрепить'});
    await deviations.waitFor(); await recommendations.waitFor();
    await page.getByText('⚠️ В документе выявлены отклонения',{exact:true}).waitFor();
    assert.equal(await deviations.getByRole('columnheader',{name:'Требование № 5246',exact:true}).count(),1);
    assert.equal(await recommendations.getByRole('columnheader',{name:'Требование № 5246',exact:true}).count(),1);
    for (const table of [deviations, recommendations]) {
      assert.ok(await table.getByRole('columnheader').evaluateAll(cells => cells.every(cell => getComputedStyle(cell).textAlign === 'left')));
    }
    assert.equal(await deviations.getByRole('row').count(),3);
    assert.equal(await recommendations.getByRole('row').count(),6);
    assert.equal(await deviations.getByRole('columnheader').count(),3);
    assert.equal(await recommendations.getByRole('columnheader').count(),3);
    const checkReportWidths = async (first, second) => {
      const measures = await Promise.all([first, second].map(table => table.evaluate(el => {
        const card = el.parentElement;
        const bubble = el.closest('[class*="messageVndReport"]');
        const rect = el.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();
        const bubbleRect = bubble?.getBoundingClientRect();
        const columns = [...el.querySelectorAll('thead th')].map(cell => cell.getBoundingClientRect().width);
        return {width:rect.width, cardWidth:cardRect.width, cardFits:!!bubbleRect && cardRect.left>=bubbleRect.left && cardRect.right<=bubbleRect.right+1, scroll:el.scrollWidth-el.clientWidth, cardScroll:card.scrollWidth-card.clientWidth, columns, layout:getComputedStyle(el).tableLayout, wrap:getComputedStyle(el.querySelector('td:nth-child(2)')).whiteSpace};
      })));
      for(const m of measures) {
        assert.ok(m.cardFits && m.scroll<=2 && m.cardScroll<=2 && m.layout==='fixed' && m.wrap==='normal',JSON.stringify(m));
        assert.ok(m.columns.length===3 && m.columns[1]>m.columns[2] && m.columns[2]>m.columns[0],JSON.stringify(m));
      }
      assert.ok(Math.abs(measures[0].width-measures[1].width)<=1,JSON.stringify(measures));
      for(let i=0;i<3;i++) assert.ok(Math.abs(measures[0].columns[i]-measures[1].columns[i])<=1,JSON.stringify(measures));
    };
    await checkReportWidths(deviations,recommendations);
    await page.screenshot({path:path.join(output,'findings-result.png')});
    await closeChat();
    await page.goto(origin+'/vnd/?review=clean#knowledge');
    await uploadAndReview();
    await page.getByText('✅ Документ соответствует требованиям',{exact:true}).waitFor();
    await page.getByText('Проверка завершена, отклонений от выбранного группового стандарта не найдено.',{exact:true}).waitFor();
    await page.getByText('Сохранить актуальный ВНД в базе знаний, в папке «Стандарты»?',{exact:true}).waitFor();
    await page.screenshot({path:path.join(output,'clean-result.png')});
    await page.locator('textarea').fill('Да');await page.locator('textarea').press('Enter');
    await page.getByText('Сохранил «Проверенный регламент.docx» в базу знаний, в папку «Стандарты».',{exact:true}).waitFor();
    await page.screenshot({path:path.join(output,'saved-to-standards.png')});
    await closeChat();
    await page.goto(origin+'/');
    await page.getByRole('button',{name:'Закрыть чат',exact:true}).waitFor();
    await page.goto(origin+'/?atlas=vnd-to-be.result&embed=1');
    const atlasDeviation=page.getByRole('table').filter({hasText:'Выявленное отклонение в документе ДЗО'});
    const atlasRecommendation=page.getByRole('table').filter({hasText:'Что рекомендуем закрепить'});
    await atlasDeviation.waitFor(); await atlasRecommendation.waitFor();
    await checkReportWidths(atlasDeviation,atlasRecommendation);
    await page.setViewportSize({width:800,height:900});
    await checkReportWidths(atlasDeviation,atlasRecommendation);
    await page.setViewportSize({width:1728,height:1100});
    await page.goto(origin+'/scenario-map/');
    await page.locator('#root').filter({hasText:/ВНД/}).waitFor();
    await page.screenshot({path:path.join(output,'scenario-map.png'),fullPage:true});
    await page.goto(origin+'/scenario-map/?scenario=vnd-to-be&step=vnd-to-be.standard&view=screens');
    const branches=page.getByRole('group',{name:'Варианты продолжения ВНД',exact:true});
    await branches.getByRole('button',{name:'Есть отклонения',exact:true}).waitFor();
    await branches.getByRole('button',{name:'Отклонений нет',exact:true}).click();
    assert.ok(page.url().includes('step=vnd-to-be.clean'));
    await page.getByRole('button',{name:'Открыть 100%',exact:true}).click();
    const live=page.frameLocator('.screen-modal iframe');
    await live.getByText('Сохранить актуальный ВНД в базе знаний, в папке «Стандарты»?',{exact:true}).waitFor();
    assert.equal(await live.getByRole('table').filter({hasText:'Выявленное отклонение в документе ДЗО'}).count(),0);
    await live.getByText('✅ Документ соответствует требованиям',{exact:true}).waitFor();
    await page.getByRole('button',{name:'Закрыть просмотр',exact:true}).click();
    await branches.getByRole('button',{name:'Исходный файл сохранён',exact:true}).click();
    await page.getByRole('button',{name:'Открыть 100%',exact:true}).click();
    await live.getByText('Сохранил «Регламент управления операционными рисками.docx» в базу знаний, в папку «Стандарты».',{exact:true}).waitFor();
    await page.getByRole('button',{name:'Следующий экран',exact:true}).isDisabled().then(disabled=>assert.equal(disabled,true));
    await page.getByRole('button',{name:'Закрыть просмотр',exact:true}).click();
    await page.screenshot({path:path.join(output,'vnd-to-be-branches-map.png'),fullPage:true});
    await page.waitForFunction(()=>Array.from(document.images).every(img=>img.complete));
    const broken=await page.locator('img').evaluateAll(images=>images.filter(img=>!img.complete || !img.naturalWidth).map(img=>img.src));
    assert.deepEqual(broken,[]);
    assert.deepEqual(errors,[]);
    for (const viewport of [{width:1440,height:900},{width:390,height:844}]) {
      await page.setViewportSize(viewport);
      const response=await page.goto(origin+'/to-be/index.html?entry=home&achievement=1');
      assert.ok(response?.ok(), 'TO-BE HTML unavailable: '+response?.status());
      const award=page.locator('#nh-award');
      try { await award.waitFor({state:'visible'}); } catch (e) { console.error('Hub popup diagnostics',JSON.stringify({url:page.url(),title:await page.title(),errors,dom:await page.evaluate(()=>({hub:!!document.getElementById('nh-root'),award:document.getElementById('nh-award')?.hidden,scrim:document.getElementById('scrim')?.hidden,script:[...document.scripts].map(x=>x.src).filter(Boolean)}))})); await page.screenshot({path:path.join(output,'hub-award-error-'+viewport.width+'.png')}); throw e; }
      assert.ok(await award.getByText('Охотник на риски',{exact:true}).isVisible());
      const rect=await award.boundingBox();
      assert.ok(rect && rect.x>=0 && rect.x+rect.width<=viewport.width+1,JSON.stringify(rect));
      await page.screenshot({path:path.join(output,'hub-award-'+viewport.width+'.png')});
      await award.locator('.nh-award-main').click();
      await page.locator('#nh-root [data-medal="risk-hunter"].nh-new-medal').waitFor();
      assert.ok(await page.locator('#nh-root .nh-level-banner').getByText('Зоркий аналитик',{exact:true}).isVisible());
      const titleToggle=page.locator('#nh-root .nh-level-banner [data-titles]');
      await titleToggle.click();
      assert.equal(await titleToggle.getAttribute('aria-expanded'),'true');
      assert.equal(await page.locator('#nh-root .nh-title-card').count(),4);
      assert.ok(await page.locator('#nh-root .nh-title-card.current').getByText('Зоркий аналитик',{exact:true}).isVisible());
      assert.equal(await page.locator('#nh-root .nh-tabs [data-go="titles"]').count(),0);
      await titleToggle.click();
      assert.equal(await titleToggle.getAttribute('aria-expanded'),'false');
      await page.locator('.home-avatar').click();
      const menu=page.locator('#nh-pop');
      await menu.getByText('Зоркий аналитик',{exact:true}).waitFor();
      await menu.locator('[data-replay]').click();
      await award.waitFor({state:'visible'});
      await award.locator('.nh-award-close').click();
      await award.waitFor({state:'hidden'});
      assert.ok(await page.locator('.home-avatar').evaluate(el=>el.classList.contains('nh-award-unread')));
    }
    // The greeting runs on the first actual home entry, not behind the chat.
    for (const viewport of [{width:1440,height:900},{width:390,height:844}]) {
      await page.setViewportSize(viewport);
      await page.goto(origin+'/to-be/index.html?entry=home');
      await page.waitForFunction(()=>document.querySelector('#home-greeting')?.dataset.greetingMotion==='complete');
      const heading=page.locator('#home-greeting');
      assert.equal(await heading.textContent(),'Привет! Я твой виртуальный помощник.');
      assert.equal(await heading.locator('i').count(),0);
      assert.equal(await heading.locator('span').evaluate(el=>getComputedStyle(el).color),'rgb(50, 201, 155)');
      assert.equal(await page.evaluate(()=>window.gsap.version),'3.13.0');
    }
    await page.goto(origin+'/to-be/index.html');
    assert.equal(await page.locator('#home-greeting').getAttribute('data-greeting-motion'),null);
    await closeChat();
    await page.waitForFunction(()=>document.querySelector('#home-greeting')?.dataset.greetingMotion==='complete');
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto(origin+'/to-be/index.html?entry=home');
    await page.waitForFunction(()=>document.querySelector('#home-greeting')?.dataset.greetingMotion==='reduced');
    assert.equal(await page.locator('#home-greeting i').count(),0);
    await page.emulateMedia({reducedMotion:'no-preference'});
    // Isolate the logo-to-mascot handoff from the external asset loading speed.
    await page.route('**/norm-mascot/lib/norm-reactions.js*',route=>route.fulfill({
      contentType:'application/javascript',headers:{'access-control-allow-origin':'*'},
      body:`export function mountNormReactions(host){
        host.append(document.createElement('span'));
        return {getState:()=> 'idle',setSize(){},setThinking(){},like(){},destroy(){}};
      }`
    }));
    for (const viewport of [{width:1440,height:900},{width:390,height:844}]) {
      await page.setViewportSize(viewport);
      await page.goto(origin+'/to-be/index.html?entry=home');
      const mascot=page.locator('#home-mascot');
      const host=page.locator('#home-mascot-host');
      const logo=mascot.locator('.home-mascot-fallback');
      await host.locator(':scope > span').waitFor({state:'attached'});
      const initial=await mascot.boundingBox();
      assert.equal(await logo.evaluate(el=>getComputedStyle(el).opacity),'1');
      assert.equal(await host.evaluate(el=>getComputedStyle(el).opacity),'0');
      await host.evaluate(el=>el.dispatchEvent(new CustomEvent('norm-idle-ready')));
      await page.waitForFunction(()=>{
        const host=document.getElementById('home-mascot-host');
        const logo=document.querySelector('.home-mascot-fallback');
        const a=Number(getComputedStyle(host).opacity),b=Number(getComputedStyle(logo).opacity);
        return a>0 && a<1 && b>0 && b<1;
      });
      // The full reaction renderer may finish during the first fade; it must not restart it.
      await host.evaluate(el=>el.dispatchEvent(new CustomEvent('norm-ready')));
      await page.waitForFunction(()=>document.getElementById('home-mascot').dataset.mascotMotion==='complete');
      assert.equal(await logo.evaluate(el=>getComputedStyle(el).opacity),'0');
      assert.equal(await host.evaluate(el=>getComputedStyle(el).opacity),'1');
      assert.equal(await host.evaluate(el=>el.style.opacity),'');
      assert.deepEqual(await mascot.boundingBox(),initial);
      await host.evaluate(el=>el.dispatchEvent(new CustomEvent('norm-ready')));
      assert.equal(await mascot.getAttribute('data-mascot-motion'),'complete');
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.goto(origin+'/to-be/index.html?entry=home');
    const mascotHost=page.locator('#home-mascot-host');
    await mascotHost.locator(':scope > span').waitFor({state:'attached'});
    await mascotHost.evaluate(el=>el.dispatchEvent(new CustomEvent('norm-ready')));
    assert.equal(await page.locator('#home-mascot').getAttribute('data-mascot-motion'),'reduced');
    assert.equal(await mascotHost.evaluate(el=>getComputedStyle(el).opacity),'1');
    await page.emulateMedia({reducedMotion:'no-preference'});
    assert.deepEqual(errors,[]);
    console.log('VND entries, dismissal, supplied query, root and scenario map passed.');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
