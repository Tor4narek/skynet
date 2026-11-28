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
  const compactStyle=document.createElement('style');compactStyle.textContent='.widget.open .panel{width:min(360px,calc(100vw - 24px));height:min(510px,calc(100vh - 140px));max-height:calc(100vh - 140px)}';root.appendChild(compactStyle);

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
  q('.close-chat').onclick=()=>{if(typeof exitVoice!=='undefined' && voiceMode)exitVoice.click();widget.classList.remove('open')};
  function openVoice(){openChat();voice.classList.add('active');voice.scrollIntoView({block:'nearest'})}
  q('.voice-quick').onclick=openVoice;q('.mic').onclick=()=>{voice.classList.add('active');voice.scrollIntoView({block:'nearest'})};
  q('.voice-back').onclick=()=>voice.classList.remove('active');
  // История и данные тарифа живут только в этой вкладке.
  const history=[]; let tariffs=[], socket=null, ready=null, responseNode=null, busy=false, tariffRecommendationPending=false, lastUserText='', capturedAddress='', capturedPhone='', orderStatus='not_created', tariffStatus='not_requested', autoAddress='', autoPhone='';
  let recording=null, recognized=[], partial='', playback=null, awaitingSpeech=false, startingMic=false, voiceMode=false, nextAudioTime=0, audioQueue=Promise.resolve(), audioTimer=null, audioSources=[];
  const exitVoice=document.createElement('button');exitVoice.type='button';exitVoice.className='back';exitVoice.textContent='Завершить разговор';exitVoice.hidden=true;q('.voice-controls').appendChild(exitVoice);
  exitVoice.onclick=()=>{voiceMode=false;exitVoice.hidden=true;clearTimeout(audioTimer);for(const source of audioSources){try{source.stop()}catch{}}audioSources=[];if(recording)stopRecording(true);transmit({type:'response.cancel'});q('.voice-status').textContent='Разговор завершён';};
  q('.foot').textContent='Сообщения обрабатываются помощником';
  q('.body > .msg').textContent='Привет! Расскажите, как вы пользуетесь интернетом.';
  function setState(next){if(frames[next]){state=next;frame=0;render()}}
  function message(text,user=false){const el=document.createElement('div');el.className='msg'+(user?' user':'');el.textContent=text;messages.appendChild(el);el.scrollIntoView({block:'nearest'});return el}
  function connect(){
    if(socket && socket.readyState===WebSocket.OPEN)return Promise.resolve();
    if(ready)return ready;
    ready=new Promise((resolve,reject)=>{
      socket=new WebSocket('ws://127.0.0.1:8000/ws');
      socket.onopen=()=>resolve();
      socket.onerror=()=>reject(new Error('Не удалось подключиться к серверу помощника.'));
      socket.onclose=()=>{voiceMode=false;exitVoice.hidden=true;ready=null;socket=null;busy=false;awaitingSpeech=false;if(recording)stopRecording(false)};
      socket.onmessage=e=>handleEvent(JSON.parse(e.data));
    }).catch(e=>{ready=null;throw e});return ready;
  }
  function transmit(data){if(socket && socket.readyState===WebSocket.OPEN)socket.send(JSON.stringify(data))}
  function handleEvent(e){
    if(e.type==='state.changed'){if(e.state!=='idle'||!playback||nextAudioTime<=playback.currentTime)setState(e.state);if(e.state==='idle'||e.state==='error'){busy=false;if(e.state==='idle' && tariffRecommendationPending){tariffRecommendationPending=false;setTimeout(()=>send('Подбери мне тариф из полученного списка с учётом моих потребностей.'),200)}}}
    if(e.type==='ui.action' && e.action==='open_address_form'){showAddressForm();}
    if(e.type==='transcript.partial'){if(recording && e.text.trim()){recording.heardSpeech=true;recording.lastSpeech=performance.now()}partial=e.text;prefillFromMessage(e.text);q('.voice-status').textContent='Слышу: '+e.text}
    if(e.type==='transcript.final'){if(recording && e.text.trim()){recording.heardSpeech=true;recording.lastSpeech=performance.now()}recognized.push(e.text);prefillFromMessage(e.text);partial='';q('.voice-status').textContent='Слышу: '+recognized.join(' ')}
    if(e.type==='audio.input.ended'){awaitingSpeech=false;if(!voiceMode)return;const text=(recognized.join(' ')||partial).trim();recognized=[];partial='';q('.voice-status').textContent='';if(text)send(text,true);else{voiceMode=false;exitVoice.hidden=true;message('Не удалось разобрать речь. Попробуйте ещё раз.');}}
    if(e.type==='assistant.text.delta'){if(!responseNode)responseNode=message('');responseNode.textContent+=e.text;responseNode.scrollIntoView({block:'nearest'})}
    if(e.type==='assistant.text.final'){if(!responseNode)responseNode=message('');responseNode.textContent=e.text;history.push({role:'assistant',content:e.text});responseNode=null}
    if(e.type==='audio.start'){nextAudioTime=0;audioQueue=Promise.resolve()}
    if(e.type==='audio.chunk'){if(voiceMode)setState('speaking');audioQueue=audioQueue.then(()=>playAudioChunk(e.data,24000));}
    if(e.type==='audio.end')audioQueue=audioQueue.then(()=>{const delay=playback?Math.max(0,(nextAudioTime-playback.currentTime)*1000):0;audioTimer=setTimeout(()=>{if(voiceMode){busy=false;q('.voice-start').click()}},delay+150)});
    if(e.type==='error'){voiceMode=false;exitVoice.hidden=true;awaitingSpeech=false;busy=false;responseNode=null;q('.voice-status').textContent=e.message;message(e.message);if(recording)stopRecording(false)}
  }
  async function send(text,voiceAnswer=false){text=text.trim();if(!text||busy)return;lastUserText=text;prefillFromMessage(text);message(text,true);input.value='';busy=true;try{await connect();transmit({type:'text.message',request_id:crypto.randomUUID(),text,history:history.slice(-40),tariffs,workflow:{form_open:!test.hidden,address_selected:!!houseSelect.value,phone_verified:!!verifiedPhone&&verifiedPhone===phoneDigits(),order_status:orderStatus,tariff_status:tariffStatus},voice:voiceAnswer});history.push({role:'user',content:text})}catch(e){busy=false;message(e.message)}}
  q('form').onsubmit=e=>{e.preventDefault();send(input.value)};
  async function playAudioChunk(encoded,rate){try{if(!playback)playback=new AudioContext();await playback.resume();const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));if(!bytes.length)return;const view=new DataView(bytes.buffer);const buffer=playback.createBuffer(1,Math.floor(bytes.length/2),rate);const out=buffer.getChannelData(0);for(let i=0;i<out.length;i++)out[i]=view.getInt16(i*2,true)/32768;const source=playback.createBufferSource();source.buffer=buffer;source.connect(playback.destination);const start=Math.max(playback.currentTime+.03,nextAudioTime);source.start(start);nextAudioTime=start+buffer.duration;audioSources.push(source);source.onended=()=>{audioSources=audioSources.filter(x=>x!==source)}}catch(e){voiceMode=false;exitVoice.hidden=true;q('.voice-status').textContent='Не удалось воспроизвести звук.'}}
  function stopRecording(sendEnd=true){if(!recording)return;recording.node.disconnect();recording.source.disconnect();recording.stream.getTracks().forEach(t=>t.stop());recording.context.close();recording=null;q('.voice-start').textContent='🎙 Говорить';if(sendEnd){awaitingSpeech=true;q('.voice-status').textContent='Распознаю…';transmit({type:'audio.end'})}else q('.voice-status').textContent='';}
  q('.voice-start').onclick=async()=>{
    if(recording){stopRecording();return}if(busy||awaitingSpeech||startingMic)return;
    voiceMode=true;exitVoice.hidden=false;if(!playback)playback=new AudioContext();playback.resume();startingMic=true;try{await connect();const stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true}});const context=new AudioContext();await context.resume();const source=context.createMediaStreamSource(stream);const node=context.createScriptProcessor(4096,1,1);recording={stream,context,source,node,started:performance.now(),lastSpeech:0,heardSpeech:false};recognized=[];partial='';transmit({type:'audio.start'});source.connect(node);node.connect(context.destination);node.onaudioprocess=e=>{if(!recording)return;const input=e.inputBuffer.getChannelData(0);let energy=0;for(const sample of input)energy+=sample*sample;const rms=Math.sqrt(energy/input.length),now=performance.now();if(rms>0.018){recording.heardSpeech=true;recording.lastSpeech=now}const shouldStop=(recording.heardSpeech&&now-recording.lastSpeech>1800)||now-recording.started>60000;const ratio=context.sampleRate/16000,len=Math.floor(input.length/ratio),buffer=new ArrayBuffer(len*2),view=new DataView(buffer);for(let i=0;i<len;i++){const v=Math.max(-1,Math.min(1,input[Math.floor(i*ratio)]));view.setInt16(i*2,v<0?v*32768:v*32767,true)}const bytes=new Uint8Array(buffer);let binary='';for(const byte of bytes)binary+=String.fromCharCode(byte);transmit({type:'audio.chunk',data:btoa(binary)});if(shouldStop)stopRecording()};q('.voice-start').textContent='■ Закончить';q('.voice-status').textContent='Слушаю вас…';
    }catch(e){voiceMode=false;exitVoice.hidden=true;q('.voice-status').textContent=e.name==='NotAllowedError'?'Разрешите доступ к микрофону в браузере.':'Не удалось включить микрофон или подключиться к серверу.';stopRecording(false)}finally{startingMic=false}
  };

  function windowTariffs(records){tariffs=records;if(!records.length){tariffStatus='empty';message('SkyNet вернул пустой список тарифов. Уточните доступность у оператора.');return}tariffStatus='received';message('Тарифы по адресу получены. Помогу выбрать подходящий вариант.');if(busy)tariffRecommendationPending=true;else send('Подбери мне тариф из полученного списка с учётом моих потребностей.');}

  // Реальная заявка создаётся только после проверки телефона и отдельного нажатия.
  const test = document.createElement('section');
  test.innerHTML = `<style>
    .test-order{padding:14px;border:1px solid #dbe6dc;border-radius:16px;margin:12px 0;background:#f9fcf9;color:#1e2b20;font:13px system-ui;line-height:1.45}
    .test-order h3{font-size:15px;margin:0 0 8px}.test-order p{margin:8px 0}.test-order label{display:block;margin:10px 0 4px;font-weight:650}.test-order input,.test-order select{width:100%;padding:9px;border:1px solid #b8c8bb;border-radius:9px;font:inherit;background:white;color:#17251a}.test-order button{padding:9px 12px;border:0;border-radius:9px;background:#278a48;color:white;font:inherit;font-weight:650;cursor:pointer;margin:8px 0}.test-order button:disabled{opacity:.5;cursor:not-allowed}.test-order [hidden]{display:none}.address-suggestions{max-height:180px;overflow:auto;background:#fff;border:1px solid #b8c8bb;border-radius:9px;margin-top:4px}.address-suggestions button{display:block;width:100%;text-align:left;background:white;color:#1e2b20;border-radius:0;margin:0;padding:9px 10px;font-weight:400}.address-suggestions button:hover,.address-suggestions button:focus{background:#eaf5eb}.test-order .warning{color:#684814}.test-order pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:220px;overflow:auto;background:#eef3ee;padding:10px;border-radius:8px}.test-order a{color:#186e36}
  </style><div class="test-order"><h3>Проверка заявки SkyNet</h3><p class="warning">Форма отправляет данные в SkyNet и может создать реальную заявку и привести к звонку. Используйте свой номер и адрес.</p><label for="order-address">Улица и дом</label><input id="order-address" autocomplete="off" placeholder="Например, Репищева 20" aria-autocomplete="list" aria-controls="address-suggestions" aria-expanded="false"><div id="address-suggestions" class="address-suggestions" role="listbox" hidden></div><select id="order-house" hidden aria-label="Выбранный дом"><option value="">Адрес не выбран</option></select><label for="order-phone">Ваш телефон</label><input id="order-phone" type="tel" autocomplete="tel" placeholder="+7 999 123-45-67"><button type="button" class="send-code" hidden>Подтвердить телефон</button><div class="code-area" hidden><label for="order-code">Код из SMS</label><input id="order-code" inputmode="numeric" maxlength="6" autocomplete="one-time-code"><button type="button" class="verify-code">Проверить код</button></div><p class="order-status" role="status">Введите адрес и выберите дом.</p><button type="button" class="create-order" hidden disabled>Создать реальную заявку</button><pre class="order-result" hidden></pre><p><a href="https://skynet.ru/order/" target="_blank" rel="noopener noreferrer">Официальная форма SkyNet</a></p></div>`;
  test.hidden=true; body.appendChild(test);
  const tq=x=>test.querySelector(x), result=tq('.order-result'), status=tq('.order-status');
  let addressCache=null, selectedPhone=null, verifiedPhone=null, orderInFlight=false;
  function showAddressForm(){if(!test.hidden)return;test.hidden=false;applyCapturedData();test.scrollIntoView({block:'nearest',behavior:'smooth'})}
  function prefillFromMessage(text){
    const phone=text.match(/(?:\+?7|8)[\s()\-]*\d(?:[\s()\-]*\d){9}/);
    if(phone)capturedPhone=phone[0];
    const withoutPhone=phone?text.replace(phone[0],''):text;
    const address=withoutPhone.match(/(?:улица|улице|улицу|ул\.?|проспект|проспекте|проспекту|пр\.?|переулок|шоссе|набережная)\s+[^,.!?;]{2,70}?\s+(?:дом\s*)?\d+[а-яa-z0-9\/\-]*/i);
    if(address)capturedAddress=address[0];
    if(!test.hidden)applyCapturedData();
  }
  function applyCapturedData(){
    const phone=tq('#order-phone'),address=tq('#order-address');
    if(capturedPhone&&(!phone.value||phone.value===autoPhone)&&phone.value!==capturedPhone){phone.value=capturedPhone;autoPhone=capturedPhone;phone.dispatchEvent(new Event('input',{bubbles:true}))}
    if(capturedAddress&&(!address.value||address.value===autoAddress)&&address.value!==capturedAddress&&!houseSelect.value){address.value=capturedAddress;autoAddress=capturedAddress;address.dispatchEvent(new Event('input',{bubbles:true}))}
  }
  function phoneDigits(){let d=tq('#order-phone').value.replace(/\D/g,'');if(d.length===11&&(d[0]==='7'||d[0]==='8'))d=d.slice(1);return /^\d{10}$/.test(d)?d:null}
  async function api(path,method='GET',payload=null,version='0.1'){
    const opts={method,credentials:'include',headers:{Accept:'version='+version,'X-Requested-With':'XMLHttpRequest','X-Environment':'javascript'}};
    if(payload!==null){opts.headers['Content-Type']='application/json';opts.body=JSON.stringify(payload)}
    const res=await fetch('https://skynet.ru/api'+path,opts);const obj=await res.json();if(!res.ok||obj.result==='error')throw new Error(obj.resultDesc||obj.resultCode||'Ошибка сервера');return obj;
  }
  function updateButton(){const validPhone=phoneDigits();const verified=!!verifiedPhone&&verifiedPhone===validPhone;tq('.send-code').hidden=!validPhone||verified;tq('.create-order').hidden=!verified||!tq('#order-house').value;tq('.create-order').disabled=!tq('#order-house').value||!verified||orderInFlight}
  tq('#order-phone').addEventListener('input',()=>{verifiedPhone=null;selectedPhone=null;tq('.code-area').hidden=true;updateButton()});tq('#order-house').addEventListener('change',updateButton);
  let addressTimer, addressVersion=0, addressLoad=null;
  const addressInput=tq('#order-address'), suggestions=tq('#address-suggestions'), houseSelect=tq('#order-house');
  function closeSuggestions(){suggestions.hidden=true;addressInput.setAttribute('aria-expanded','false')}
  async function findAddresses(version){try{
    const entered=addressInput.value.trim();if(entered.length<3){closeSuggestions();status.textContent='Введите улицу и номер дома.';return}
    status.textContent='Ищем адрес…';
    if(!addressCache){if(!addressLoad)addressLoad=fetch('https://skynet.ru/data/addresses.json',{credentials:'include'}).then(r=>{if(!r.ok)throw new Error('Не удалось загрузить базу адресов');return r.json()}).catch(e=>{addressLoad=null;throw e});addressCache=await addressLoad}
    if(version!==addressVersion)return;
    const query=entered.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/gi,' ').trim().split(/\s+/).filter(t=>t&&!['улица','улице','улицу','ул','проспект','проспекте','проспекту','пр','дом','д'].includes(t));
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
  tq('.create-order').onclick=async()=>{const house=tq('#order-house').value,phone=phoneDigits();if(!house||!phone||verifiedPhone!==phone||orderInFlight)return;orderInFlight=true;orderStatus='pending';updateButton();try{status.textContent='Создаём заявку в SkyNet…';const r=await api('/orders','POST',{home_id:Number(house),phones:[phone]},'0.3');const token=r.order_temp_ident;if(!token){orderStatus='unknown';status.textContent=r.order_exists?'SkyNet сообщил о существующей заявке.':'Ответ получен, но временный идентификатор отсутствует. Проверьте заявку в SkyNet.';return}orderStatus='created';tariffStatus='loading';status.textContent='Заявка создана. Получаем тарифы…';const tariffs=await api('/orders/'+encodeURIComponent(token)+'/tarifs');if(!tariffs.data||typeof tariffs.data!=='object')throw new Error('SkyNet не вернул список тарифов');const records=Object.values(tariffs.data).filter(item=>item&&typeof item==='object'&&item.id);windowTariffs(records);result.hidden=false;result.textContent='Номер заявки: '+(r.order_id??'не указан')+'\nТарифов получено: '+records.length+'\n\n'+JSON.stringify(records,null,2);status.textContent=records.length?'Заявка создана; тарифы получены. Загружаем общий каталог оборудования…':'Заявка создана, но список тарифов пуст. Уточните условия у SkyNet.';try{const equipmentResponse=await fetch('https://skynet.ru/data/price-list.json',{credentials:'include',cache:'no-cache'});if(!equipmentResponse.ok)throw new Error('HTTP '+equipmentResponse.status);const equipment=await equipmentResponse.json();if(!Array.isArray(equipment))throw new Error('Неожиданный формат каталога');const activeEquipment=equipment.filter(item=>item.active===true);result.textContent+='\n\nОБЩИЙ КАТАЛОГ ОБОРУДОВАНИЯ (доступность по адресу не проверена):\n'+JSON.stringify(activeEquipment,null,2);status.textContent=records.length?'Заявка создана; тарифы и общий каталог оборудования получены.':'Заявка создана, но список тарифов пуст. Уточните условия у SkyNet.'}catch(e){status.textContent='Заявка создана, тарифы получены; каталог оборудования загрузить не удалось: '+e.message} }catch(e){if(orderStatus==='pending')orderStatus='unknown';if(tariffStatus==='loading')tariffStatus='error';status.textContent='Ошибка: '+e.message+'. Если заявка уже была создана, не отправляйте повторно до проверки в SkyNet.'}finally{orderInFlight=false;tq('.create-order').disabled=true}};

  // Панель для ручной проверки поведения и состояний во время разработки.
  const debugStyle=document.createElement('style');debugStyle.textContent=`
    .designer-toggle{position:fixed;left:12px;bottom:12px;z-index:2147483647;background:#252e28;color:white;border:0;border-radius:10px;padding:9px 12px;font:12px system-ui;cursor:pointer;box-shadow:0 4px 16px #0003}
    .designer-panel{position:fixed;left:12px;bottom:55px;z-index:2147483647;width:min(310px,calc(100vw - 24px));max-height:70vh;overflow:auto;background:white;border:1px solid #dfe8df;border-radius:16px;box-shadow:0 8px 30px #0003;padding:14px;color:#1b2820;font:13px system-ui}
    .designer-panel[hidden]{display:none}.designer-panel h3{margin:0 0 5px;font-size:15px}.designer-panel p{font-size:12px;line-height:1.4;color:#718075;margin:7px 0}.designer-grid{display:flex;flex-wrap:wrap;gap:6px}.designer-panel button{border:1px solid #d8e5d8;background:#f7faf7;border-radius:9px;padding:7px 9px;color:#275c35;font:12px system-ui;cursor:pointer}.designer-panel button:hover{background:#e4f3e5}.designer-status{padding:6px 0;font-weight:650}
  `;root.appendChild(debugStyle);
  const debug=document.createElement('aside');debug.innerHTML=`<button class="designer-toggle" type="button" aria-expanded="false">⚙ Для дизайнера</button><div class="designer-panel" hidden><h3>Панель дизайнера</h3><p>Тестовые состояния маскота и подсказки. Данные не отправляются.</p><div class="designer-status">Состояние: ожидание</div><div class="designer-grid"><button data-debug="idle">Ожидание</button><button data-debug="greeting">Приветствие</button><button data-debug="listening">Слушает</button><button data-debug="speaking">Говорит</button><button data-debug="thinking">Думает</button><button data-debug="presenting">Результат</button><button data-debug="question">Уточнение</button><button data-debug="error">Ошибка</button></div><p>Проверить интерфейс:</p><div class="designer-grid"><button data-demo="chat">Открыть чат</button><button data-demo="voice">Голос</button><button data-demo="phone">Подсказка: телефон</button><button data-demo="tariff">Подсказка: тарифы</button><button data-demo="details">Подсказка: подробнее</button><button data-demo="reset">Сбросить скрытие</button></div></div>`;root.appendChild(debug);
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