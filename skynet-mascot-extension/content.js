(() => {
  if (document.getElementById('skynet-mascot-demo-host')) return;
  const host = document.createElement('div'); host.id = 'skynet-mascot-demo-host'; document.documentElement.appendChild(host);
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = SkyNetMascot.components.widget() + SkyNetMascot.components.debugPanel();
  for (const file of ['design-tokens.css', 'extension.css']) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = chrome.runtime.getURL(file);
    root.appendChild(link);
  }
  const q = s => root.querySelector(s), widget=q('.widget'), hint=q('.hint'), voice=q('.voice'), input=q('.input input'), messages=q('.messages'), character=q('.character img'), body=q('.body');
  root.querySelectorAll('img').forEach(img => { const name=img.getAttribute('src').split('/').pop(); img.src=chrome.runtime.getURL('frames/'+name); });
  body.insertBefore(voice,body.querySelector('.msg'));
  // Изолированный демо-сценарий; он не обращается к API SkyNet.
  const demoView=document.createElement('div');demoView.className='demo-workflow';demoView.hidden=true;demoView.innerHTML='<iframe title="Демо пользовательского пути"></iframe><button class="demo-workflow-close" type="button" aria-label="Закрыть демо"><svg class="material-icons" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></button>';q('.panel').appendChild(demoView);
  const demoButton=document.createElement('button');demoButton.type='button';demoButton.className='open-demo-workflow';demoButton.textContent='Пройти демо с учебными данными';messages.after(demoButton);
  demoButton.onclick=()=>{const iframe=demoView.querySelector('iframe');if(!iframe.src)iframe.src=chrome.runtime.getURL('workflow-prototype.html?embed=1');demoView.hidden=false};demoView.querySelector('.demo-workflow-close').onclick=()=>{demoView.hidden=true};

  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0,state='idle', dismissed=sessionStorage.getItem('skynetMascotDismissed')==='1';
  const frames={idle:[1,1,1,1,1,2,3,1,1,1,1],greeting:[1,2,3,2],listening:[1,2,3],speaking:[1,2,3,2],thinking:[1,2,3,2],presenting:[1,2,3,2],question:[1,2,3,2],error:[1,2,3,2]};
  function render(){const seq=frames[state];const n=motion.matches?seq[0]:seq[frame%seq.length];character.src=chrome.runtime.getURL(`frames/${state}_${n}.png`)}
  render();setInterval(()=>{if(!motion.matches){frame++;render()}},320);
  function animateGreeting(){state='greeting';frame=0;render();setTimeout(()=>{state='idle';frame=0;render()},1800)}
  function invite(title,description){if(dismissed || widget.classList.contains('open'))return;q('#hint-title').textContent=title;q('#hint-text').textContent=description;hint.classList.remove('hidden');animateGreeting()}
  function openChat(){widget.classList.add('open');hint.classList.remove('hidden');voice.classList.remove('active');animateGreeting()}
  q('.character').onclick=()=>{if(widget.classList.contains('open'))widget.classList.remove('open');else openChat()};
  q('.open-chat').onclick=openChat;
  q('.hint-close').onclick=()=>{hint.classList.add('hidden');dismissed=true;sessionStorage.setItem('skynetMascotDismissed','1')};
  q('.close-chat').onclick=()=>widget.classList.remove('open');
  function openVoice(){openChat();voice.classList.add('active');voice.scrollIntoView({block:'nearest'})}
  q('.voice-quick').onclick=openVoice;q('.mic').onclick=()=>{voice.classList.add('active');voice.scrollIntoView({block:'nearest'})};
  q('.voice-back').onclick=()=>voice.classList.remove('active');
  q('.voice-start').onclick=()=>{q('.voice-status').textContent='В демо микрофон пока не подключён'};
  function send(text){text=text.trim();if(!text)return;const a=document.createElement('div');a.className='msg user';a.textContent=text;messages.appendChild(a);const b=document.createElement('div');b.className='msg';b.textContent='Это демо интерфейса. Проверка адреса и подбор тарифа пока не подключены.';messages.appendChild(b);input.value='';messages.scrollIntoView({block:'end',behavior:'smooth'})}
  q('form').onsubmit=e=>{e.preventDefault();send(input.value)};

  // Реальная заявка создаётся только после проверки телефона и отдельного нажатия.
  const test = document.createElement('section');
  test.innerHTML = SkyNetMascot.components.orderForm();
  test.hidden=true; body.appendChild(test);
  const tq=x=>test.querySelector(x), result=tq('.order-result'), status=tq('.order-status');
  let addressCache=null, selectedPhone=null, verifiedPhone=null, orderInFlight=false;
  q('.open-chat').addEventListener('click',()=>{});
  const openForm=document.createElement('button');openForm.type='button';openForm.className='action';openForm.textContent='Проверить адрес и создать заявку';openForm.style.margin='10px 0';messages.after(openForm);
  openForm.addEventListener('click',()=>{test.hidden=false;openForm.hidden=true;test.scrollIntoView({block:'nearest'})});
  function phoneDigits(){let d=tq('#order-phone').value.replace(/\D/g,'');if(d.length===11&&(d[0]==='7'||d[0]==='8'))d=d.slice(1);return /^\d{10}$/.test(d)?d:null}
  async function api(path,method='GET',payload=null,version='0.1'){
    const opts={method,credentials:'include',headers:{Accept:'version='+version,'X-Requested-With':'XMLHttpRequest','X-Environment':'javascript'}};
    if(payload!==null){opts.headers['Content-Type']='application/json';opts.body=JSON.stringify(payload)}
    const res=await fetch('https://skynet.ru/api'+path,opts);const obj=await res.json();if(!res.ok||obj.result==='error')throw new Error(obj.resultDesc||obj.resultCode||'Ошибка сервера');return obj;
  }
  function updateButton(){tq('.create-order').disabled=!tq('#order-house').value||!verifiedPhone||verifiedPhone!==phoneDigits()||orderInFlight}
  tq('#order-phone').addEventListener('input',()=>{verifiedPhone=null;selectedPhone=null;tq('.code-area').hidden=true;updateButton()});tq('#order-house').addEventListener('change',updateButton);
  let addressTimer, addressVersion=0, addressLoad=null;
  const addressInput=tq('#order-address'), suggestions=tq('#address-suggestions'), houseSelect=tq('#order-house');
  function closeSuggestions(){suggestions.hidden=true;addressInput.setAttribute('aria-expanded','false')}
  async function findAddresses(version){try{
    const entered=addressInput.value.trim();if(entered.length<3){closeSuggestions();status.textContent='Введите улицу и номер дома.';return}
    status.textContent='Ищем адрес…';
    if(!addressCache){if(!addressLoad)addressLoad=fetch('https://skynet.ru/data/addresses.json',{credentials:'include'}).then(r=>{if(!r.ok)throw new Error('Не удалось загрузить базу адресов');return r.json()}).catch(e=>{addressLoad=null;throw e});addressCache=await addressLoad}
    if(version!==addressVersion)return;
    const query=entered.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/gi,' ').trim().split(/\s+/).filter(Boolean);
    if(!query.length){closeSuggestions();return}
    const {streets,streets_max_length:width,homes}=addressCache;const matches=[];
    for(let i=0;i<homes.length&&matches.length<20;i++){const street=streets.slice(i*width,(i+1)*width).trim();for(const house of homes[i]){if(house.s!==3||!house.ir||house.ipa)continue;const label=street+' '+house.t;const normal=label.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/gi,' ');if(query.every(t=>normal.includes(t))){matches.push({label,id:String(house.id)});if(matches.length>=20)break}}}
    suggestions.replaceChildren();
    for(const item of matches){const button=document.createElement('button');button.type='button';button.setAttribute('role','option');button.textContent=item.label;button.addEventListener('click',()=>{addressVersion++;addressInput.value=item.label;houseSelect.replaceChildren(new Option(item.label,item.id,true,true));closeSuggestions();status.textContent='Адрес выбран. Подтвердите телефон.';updateButton()});suggestions.appendChild(button)}
    suggestions.hidden=matches.length===0;addressInput.setAttribute('aria-expanded',String(matches.length>0));status.textContent=matches.length?'Выберите точный адрес из подсказок.':'Подходящий дом не найден. Уточните адрес или воспользуйтесь официальной формой.';updateButton();
  }catch(e){if(version===addressVersion){closeSuggestions();status.textContent='Ошибка поиска адреса: '+e.message}}}
  addressInput.addEventListener('input',()=>{addressVersion++;houseSelect.replaceChildren(new Option('Адрес не выбран',''));updateButton();clearTimeout(addressTimer);const version=addressVersion;addressTimer=setTimeout(()=>findAddresses(version),250)});
  addressInput.addEventListener('keydown',e=>{if(e.key==='Escape')closeSuggestions()});
  tq('.send-code').onclick=async()=>{const phone=phoneDigits();if(!phone){status.textContent='Введите корректный российский номер телефона.';return}try{status.textContent='Проверяем телефон…';const r=await api('/orders/phones/'+encodeURIComponent(phone)+'/status');const d=r.data||{};if(d.status==='verified'){verifiedPhone=phone;status.textContent='Телефон уже подтверждён в этой сессии.';updateButton();return}if(d.need_captcha){status.textContent='SkyNet требует капчу. Подтвердите телефон в официальной форме и повторите проверку здесь.';return}if(d.next_send>1){selectedPhone=phone;tq('.code-area').hidden=false;status.textContent='Если код уже отправлен, введите его. Повторная отправка доступна позже.';return}const sent=await api('/orders/phones/'+encodeURIComponent(phone)+'/verify','PUT',{});selectedPhone=phone;if((sent.data||{}).result==='verified'){verifiedPhone=phone;status.textContent='Телефон подтверждён.';updateButton()}else{tq('.code-area').hidden=false;status.textContent='Если SkyNet отправил SMS, введите код.'}}catch(e){status.textContent='Не удалось подтвердить телефон: '+e.message+'. При запросе капчи используйте официальную форму.'}};
  tq('.verify-code').onclick=async()=>{const code=tq('#order-code').value.trim();if(!selectedPhone||selectedPhone!==phoneDigits()||!/^\d{6}$/.test(code)){status.textContent='Введите шестизначный код для текущего номера.';return}try{status.textContent='Проверяем код…';const r=await api('/orders/phones/'+encodeURIComponent(selectedPhone)+'/verify','PUT',{code});if((r.data||{}).result==='verified'){verifiedPhone=selectedPhone;tq('#order-code').value='';status.textContent='Телефон подтверждён. Проверьте адрес и при желании создайте заявку.'}else status.textContent='Код не подтверждён. Проверьте его или воспользуйтесь формой SkyNet.';updateButton()}catch(e){status.textContent='Ошибка проверки кода: '+e.message}};
  tq('.create-order').onclick=async()=>{const house=tq('#order-house').value,phone=phoneDigits();if(!house||!phone||verifiedPhone!==phone||orderInFlight)return;orderInFlight=true;updateButton();try{status.textContent='Создаём заявку в SkyNet…';const r=await api('/orders','POST',{home_id:Number(house),phones:[phone]},'0.3');const token=r.order_temp_ident;if(!token){status.textContent=r.order_exists?'SkyNet сообщил о существующей заявке.':'Ответ получен, но временный идентификатор отсутствует. Проверьте заявку в SkyNet.';return}status.textContent='Заявка создана. Получаем тарифы…';const tariffs=await api('/orders/'+encodeURIComponent(token)+'/tarifs');const records=Object.values(tariffs.data||{});result.hidden=false;result.textContent='Номер заявки: '+(r.order_id??'не указан')+'\nТарифов получено: '+records.length+'\n\n'+JSON.stringify(records,null,2);status.textContent='Заявка создана; тарифы получены. Загружаем общий каталог оборудования…';try{const equipmentResponse=await fetch('https://skynet.ru/data/price-list.json',{credentials:'include',cache:'no-cache'});if(!equipmentResponse.ok)throw new Error('HTTP '+equipmentResponse.status);const equipment=await equipmentResponse.json();if(!Array.isArray(equipment))throw new Error('Неожиданный формат каталога');const activeEquipment=equipment.filter(item=>item.active===true);result.textContent+='\n\nОБЩИЙ КАТАЛОГ ОБОРУДОВАНИЯ (доступность по адресу не проверена):\n'+JSON.stringify(activeEquipment,null,2);status.textContent='Заявка создана; тарифы и общий каталог оборудования получены.'}catch(e){status.textContent='Заявка создана, тарифы получены; каталог оборудования загрузить не удалось: '+e.message} }catch(e){status.textContent='Ошибка: '+e.message+'. Если заявка уже была создана, не отправляйте повторно до проверки в SkyNet.'}finally{orderInFlight=false;tq('.create-order').disabled=true}};

  // Панель для ручной проверки поведения и состояний во время разработки.
  const debug=document.createElement('aside');debug.innerHTML=`<button class="designer-toggle" type="button" aria-expanded="false"><svg class='material-icons' viewBox='0 0 24 24' aria-hidden='true'><path d='M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z'/></svg> Для дизайнера</button><div class="designer-panel" hidden><h3>Панель дизайнера</h3><p>Тестовые состояния маскота и подсказки. Данные не отправляются.</p><div class="designer-status">Состояние: ожидание</div><div class="designer-grid"><button data-debug="idle">Ожидание</button><button data-debug="greeting">Приветствие</button><button data-debug="listening">Слушает</button><button data-debug="speaking">Говорит</button><button data-debug="thinking">Думает</button><button data-debug="presenting">Результат</button><button data-debug="question">Уточнение</button><button data-debug="error">Ошибка</button></div><p>Проверить интерфейс:</p><div class="designer-grid"><button data-demo="chat">Открыть чат</button><button data-demo="voice">Голос</button><button data-demo="phone">Подсказка: телефон</button><button data-demo="tariff">Подсказка: тарифы</button><button data-demo="details">Подсказка: подробнее</button><button data-demo="reset">Сбросить скрытие</button></div></div>`;root.appendChild(debug);
  const toggle=debug.querySelector('.designer-toggle'),panel=debug.querySelector('.designer-panel');toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden))};
  debug.querySelectorAll('[data-debug]').forEach(button=>button.onclick=()=>{state=button.dataset.debug;frame=0;render();debug.querySelector('.designer-status').textContent='Состояние: '+button.textContent});
  debug.querySelectorAll('[data-demo]').forEach(button=>button.onclick=()=>{const action=button.dataset.demo;if(action==='chat')openChat();else if(action==='voice')openVoice();else if(action==='reset'){dismissed=false;sessionStorage.removeItem('skynetMascotDismissed');sessionStorage.removeItem('skynetMascotTariffsSeen');debug.querySelector('.designer-status').textContent='Скрытие подсказок сброшено'}else{dismissed=false;widget.classList.remove('open');if(action==='phone')invite('Нужна помощь с тарифом?','Можете спросить здесь или голосом.');if(action==='tariff')invite('Не знаете, какая скорость нужна?','Помогу подобрать интернет для вашего дома.');if(action==='details')invite('Проверим этот тариф?','Узнаем, доступен ли он в вашем доме.')}});

  let timer;document.addEventListener('pointerover',e=>{if(!(e.target instanceof Element))return;const phone=e.target.closest('a[href^="tel:"]');if(!phone||phone.contains(e.relatedTarget))return;clearTimeout(timer);timer=setTimeout(()=>invite('Нужна помощь с тарифом?','Можете спросить здесь или голосом.'),650)});
  document.addEventListener('pointerout',e=>{if(e.target instanceof Element&&e.target.closest('a[href^="tel:"]'))clearTimeout(timer)});
  document.addEventListener('click',e=>{if(!(e.target instanceof Element))return;const el=e.target.closest('a,button');if(el&&/узнать подробнее/i.test(el.textContent||'')){sessionStorage.setItem('skynetMascotDetails','1');invite('Проверим этот тариф?','Узнаем, доступен ли он в вашем доме.')}},true);
  if(sessionStorage.getItem('skynetMascotDetails')==='1'){sessionStorage.removeItem('skynetMascotDetails');setTimeout(()=>invite('Проверим этот тариф?','Узнаем, доступен ли он в вашем доме.'),900)}
  const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)&&!sessionStorage.getItem('skynetMascotTariffsSeen')){sessionStorage.setItem('skynetMascotTariffsSeen','1');invite('Не знаете, какая скорость нужна?','Помогу подобрать интернет для вашего дома.');observer.disconnect()}},{threshold:.35});
  function findTariffs(){const nodes=[...document.querySelectorAll('h1,h2,h3')];const heading=nodes.find(el=>/тариф/i.test(el.textContent||''))||(location.pathname==='/'?nodes.find(el=>/^интернет$/i.test((el.textContent||'').trim())):null);if(heading){observer.observe(heading);return true}return false}
  if(!findTariffs()){const watcher=new MutationObserver(()=>{if(findTariffs())watcher.disconnect()});watcher.observe(document.body,{childList:true,subtree:true});setTimeout(()=>watcher.disconnect(),15000)}
})();
