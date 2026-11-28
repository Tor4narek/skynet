(() => {
  if (document.getElementById('skynet-mascot-demo-host')) return;
  const host = document.createElement('div'); host.id = 'skynet-mascot-demo-host'; host.style.visibility='hidden'; document.documentElement.appendChild(host);
  const root = host.attachShadow({mode:'open'});
  root.innerHTML = '<style>:host{all:initial}'+"\n*{box-sizing:border-box}body{margin:0;font:14px system-ui,sans-serif;color:#202922}iframe{position:fixed;inset:0;width:100%;height:100%;border:0;background:#f4f5f2}.switcher{position:fixed;z-index:5;top:12px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:5px;padding:6px;background:#fff;border:1px solid #dfe5dd;border-radius:15px;box-shadow:0 5px 22px #0002;white-space:nowrap}.switcher span{padding:0 5px;font-size:12px;color:#66746a}.switcher button{border:0;border-radius:10px;background:none;padding:8px 11px;cursor:pointer}.switcher button[aria-pressed=true]{background:#ddf3df;color:#155c2a;font-weight:700}.widget{--green:#278a48;position:fixed;z-index:6;right:20px;bottom:10px;width:380px;max-width:calc(100vw - 24px);font-family:system-ui,sans-serif}.character{position:absolute;right:0;bottom:0;width:110px;height:110px;padding:0;border:0;background:transparent;cursor:pointer;z-index:2}.character img{width:100%;height:100%;object-fit:contain;image-rendering:pixelated}.hint{position:absolute;right:90px;bottom:75px;width:245px;background:white;border:1px solid #e3e9e2;border-radius:18px;padding:15px;box-shadow:0 8px 30px #142b1c25}.hint:after{content:'';position:absolute;right:-7px;bottom:15px;width:13px;height:13px;background:inherit;transform:rotate(45deg);border-right:1px solid #e3e9e2;border-top:1px solid #e3e9e2}.hint p{margin:5px 0 12px;color:#69766c;font-size:13px}.hint strong{font-size:15px}.close{border:0;background:none;cursor:pointer;color:#728077;font-size:20px;line-height:1}.hint .close{position:absolute;right:8px;top:7px}.action{border:0;background:#218640;color:white;border-radius:99px;padding:8px 13px;cursor:pointer;font-weight:650}.panel{display:none;position:absolute;right:0;bottom:100px;width:360px;max-width:100%;height:min(530px,calc(100vh - 150px));background:#fff;border:1px solid #e0e7e0;border-radius:22px;box-shadow:0 14px 48px #132c1e30;overflow:hidden;flex-direction:column}.widget.open .panel{display:flex}.widget.open .hint{display:none}.head{display:flex;align-items:center;gap:10px;padding:15px 16px;border-bottom:1px solid #eef1ed}.avatar{width:38px;height:38px;border-radius:50%;background:#e9f6e8;display:grid;place-items:center}.avatar img{width:38px;height:38px;object-fit:contain;image-rendering:pixelated}.title{flex:1;font-weight:750}.title small{display:block;font-weight:400;color:#89958c;margin-top:2px}.head .close{font-size:23px}.body{flex:1;overflow:auto;padding:18px 15px}.intro{color:#99a39c;font-size:11px;text-align:center;margin-bottom:18px}.msg{max-width:90%;padding:11px 13px;margin:0 0 10px;border-radius:16px;font-size:13px;line-height:1.5;background:#f1f5f0}.msg.user{margin-left:auto;background:#dff2df}.chips{display:flex;flex-wrap:wrap;gap:7px;margin:12px 0}.chips button{border:1px solid #cfe0d1;border-radius:99px;padding:8px 10px;background:white;color:#286e3a;cursor:pointer;font-size:12px}.input{display:flex;align-items:center;gap:5px;margin:0 12px 8px;padding:6px;border:1px solid #dfe7df;border-radius:17px}.input input{min-width:0;flex:1;border:0;outline:0;background:none;padding:8px;font:inherit}.icon{border:0;width:36px;height:36px;border-radius:12px;background:#eef5ee;cursor:pointer;font-size:17px;display:grid;place-items:center}.icon img,.designer-toggle img,.voice-quick img,.close img{width:18px;height:18px;display:block}.send img,.designer-toggle img{filter:brightness(0) invert(1)}.close img{width:17px;height:17px}.send{background:#238844;color:#fff}.foot{text-align:center;color:#99a39c;font-size:10px;padding:0 10px 10px}.voice{display:none;position:absolute;inset:69px 0 0;background:#f9fcf8;z-index:3;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px}.voice.active{display:flex}.orb{width:110px;height:110px;border-radius:50%;background:#d9f2df;display:grid;place-items:center;margin-bottom:18px}.orb img{width:90px;height:90px;object-fit:contain;image-rendering:pixelated}.voice h3{margin:0 0 7px;font-size:19px}.voice p{margin:0 0 20px;color:#79867b;line-height:1.5}.voice button{border:0;border-radius:99px;padding:10px 17px;cursor:pointer}.voice .back{background:#e7eee7;margin-left:5px}.demo{color:#a1aaa2;font-size:11px;margin-top:14px}.widget[data-theme=2]{--green:#111}.widget[data-theme=2] .panel{border-radius:28px;background:#fafafa}.widget[data-theme=2] .hint{border-radius:22px;background:#1d2520;color:white}.widget[data-theme=2] .hint p{color:#cbd7cb}.widget[data-theme=2] .hint:after{border-color:#1d2520}.widget[data-theme=2] .head{background:#fff}.widget[data-theme=2] .action,.widget[data-theme=2] .send{background:#252d27}.widget[data-theme=3] .panel{width:380px;border-radius:20px}.widget[data-theme=3] .head{background:#def3dd}.widget[data-theme=3] .hint{border-radius:12px 20px 20px 20px;border:2px solid #b9e4bd}.widget[data-theme=3] .avatar{background:white}.widget[data-theme=3] .msg{border-radius:5px 16px 16px 16px}.widget[data-theme=3] .action{background:#62b530;color:#fff}.hidden{display:none!important}@media(max-width:520px){.switcher{top:5px;max-width:calc(100vw - 12px);overflow:auto}.switcher span{display:none}.widget{right:12px}.panel{height:min(520px,calc(100dvh - 130px))}.character{width:90px;height:90px}.hint{right:75px;bottom:65px}}\n\n.hint-actions{display:flex;gap:7px;align-items:center}.hint-actions .voice-quick{border:1px solid #dce8dd;background:#fff;border-radius:99px;padding:8px 11px;color:#287441;font-weight:650;cursor:pointer}.voice{background:#f7f7f6;justify-content:flex-start;overflow:auto;padding:24px 20px 18px}.voice .orb{width:105px;height:105px;flex:none;border-radius:50%;background:radial-gradient(circle at 73% 25%,#f8ffff 0%,#d3f4f8 18%,#a7e6f7 37%,#36b6f2 57%,#087bea 80%,#046cd8 100%);box-shadow:none;margin-bottom:22px;overflow:hidden}.voice .orb img{display:none}.voice h3{font-size:18px;color:#171a18}.voice p{color:#8a8d8b;font-size:13px}.voice-controls{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.voice-transcript{width:100%;text-align:left;flex:1;min-height:100px;overflow:auto;margin:4px 0 12px;padding:13px;border-radius:16px;background:#fff;color:#59655c;font-size:13px;line-height:1.5}.voice-transcript strong{color:#27332a}.voice-transcript p{margin:0 0 12px;font-size:13px;color:#59655c}.voice-transcript p:last-child{margin:0}.voice-status{font-size:12px;color:#87918a;margin-bottom:10px}.voice .voice-start{background:#212722;color:white}.voice-start img{width:16px;height:16px;vertical-align:middle;margin-right:5px;filter:brightness(0) invert(1)}.voice .back img{width:15px;height:15px;vertical-align:middle;margin-right:5px}.voice .back{margin:0;background:#ededec}.voice .demo{max-width:240px;line-height:1.4}.voice .dots{display:flex;gap:8px;margin:0 0 24px}.voice .dots i{width:5px;height:5px;border-radius:50%;background:#d2d5d2}.voice .dots i:first-child{background:#252a26}\n\n/* Спокойный интерфейс диалога: читаемые сообщения и минимум декора. */\n.panel,.widget[data-theme=\"2\"] .panel,.widget[data-theme=\"3\"] .panel{width:380px;background:#fff;border:1px solid #e5e5e5;border-radius:24px;box-shadow:0 14px 48px #0002}\n.head,.widget[data-theme=\"2\"] .head,.widget[data-theme=\"3\"] .head{background:#fff;border-bottom:1px solid #f0f0f0;padding:14px 16px}.avatar,.widget[data-theme=\"3\"] .avatar{background:#f0f1ef}.title{color:#202123}.title small{color:#8e938f}.body{padding:20px 17px}.intro{color:#aaa;text-transform:none;letter-spacing:.03em}.msg,.widget[data-theme=\"3\"] .msg{background:transparent;border-radius:0;padding:4px 0;margin-bottom:18px;max-width:100%;font-size:14px;line-height:1.6;color:#272b28}.msg.user{background:#f1f1f1;border-radius:20px;padding:10px 15px;max-width:86%}.chips button{background:#fff;border-color:#e5e5e5;color:#505750}.input{background:#f4f4f4;border:0;border-radius:24px;padding:7px 8px;margin:0 12px 9px}.input input{font-size:14px}.icon{background:transparent;border-radius:50%;color:#252a26}.send,.widget[data-theme=\"2\"] .send{background:#242725;color:#fff}.voice{background:#fff}.voice-transcript{background:#f7f7f7}.voice .back{background:#f0f0f0}.foot{color:#aaa}\n\n\n/* Голосовой шар и текст разговора находятся в одном окне. */\n.voice,.voice.active{display:flex;position:static;inset:auto;background:transparent;padding:6px 0 16px;overflow:visible;justify-content:flex-start;align-items:center}.voice .orb{width:82px;height:82px;margin:0 0 9px}.voice h3{font-size:14px;margin:0 0 3px}.voice p{font-size:12px;margin:0 0 10px}.voice-transcript,.voice .voice-back,.voice .demo{display:none}.voice-status{margin:0 0 8px}.voice-controls .voice-start{padding:8px 13px;font-size:12px}.body{padding-top:12px}\n\n"+'</style>'+"<div class=\"widget\" data-theme=\"1\"><div class=\"hint\"><button aria-label=\"Закрыть приглашение\" class=\"close hint-close\"><img alt='' data-lucide='close'></button><strong id=\"hint-title\">Помочь выбрать интернет?</strong><p id=\"hint-text\">Подберём тариф для вашего дома вместе.</p><div class=\"hint-actions\"><button class=\"action open-chat\">Написать</button></div></div><section aria-label=\"Чат с помощником\" class=\"panel\"><header class=\"head\"><div class=\"avatar\"><img alt=\"\" src=\"mascot_states/frames/idle_1.png\"/></div><div class=\"title\">Помощник SkyNet</div><button aria-label=\"Закрыть чат\" class=\"close close-chat\"><img alt='' data-lucide='close'></button></header><div class=\"body\"><div class=\"msg\">Привет! Назовите улицу и номер дома — помогу выбрать интернет.</div><div class=\"messages\"></div></div><form class=\"input\"><input aria-label=\"Сообщение\" autocomplete=\"off\" placeholder=\"Напишите сообщение...\"/><button aria-label=\"Голосовой режим\" class=\"icon mic\" type=\"button\"><img alt='' data-lucide='mic'></button><button aria-label=\"Отправить\" class=\"icon send\"><img alt='' data-lucide='send'></button></form><div class=\"foot\">Демо · без отправки данных</div></section><button aria-label=\"Открыть помощника\" class=\"character\"><img alt=\"\" src=\"mascot_states/frames/idle_1.png\"/></button></div>";
  const iconFiles={mic:'mic.svg',send:'arrow-up.svg',close:'x.svg'};
  root.querySelectorAll('[data-lucide]').forEach(icon=>{const file=iconFiles[icon.dataset.lucide];if(file)icon.src=chrome.runtime.getURL('icons/'+file)});
  const q = s => root.querySelector(s), widget=q('.widget'), hint=q('.hint'), input=q('.input input'), messages=q('.messages'), character=q('.character img'), body=q('.body');
  root.querySelectorAll('img[src^="mascot_states/frames/"]').forEach(img => { const name=img.getAttribute('src').split('/').pop(); img.src=chrome.runtime.getURL('frames/'+name); });
  const compactStyle=document.createElement('style');compactStyle.textContent='.widget.open .panel{width:min(360px,calc(100vw - 24px));height:min(510px,calc(100vh - 140px));max-height:calc(100vh - 140px)}';root.appendChild(compactStyle);

  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0,state='idle', dismissed=sessionStorage.getItem('skynetMascotDismissed')==='1';
  const frames={idle:[1,1,1,1,1,2,3,1,1,1,1],greeting:[1,2,3,2],listening:[1,2,3],speaking:[1,2,3,2],thinking:[1,2,3,2],presenting:[1,2,3,2],question:[1,2,3,2],error:[1,2,3,2]};
  function render(){const seq=frames[state];const n=motion.matches?seq[0]:seq[frame%seq.length];character.src=chrome.runtime.getURL(`frames/${state}_${n}.png`)}
  render();setInterval(()=>{if(!motion.matches){frame++;render()}},320);
  function animateGreeting(){state='greeting';frame=0;render();setTimeout(()=>{state='idle';frame=0;render()},1800)}
  function invite(title,description){if(dismissed || widget.classList.contains('open'))return;q('#hint-title').textContent=title;q('#hint-text').textContent=description;hint.classList.remove('hidden');animateGreeting()}
  function openChat(){widget.classList.add('open');hint.classList.remove('hidden');animateGreeting()}
  q('.character').onclick=()=>{if(widget.classList.contains('open')){if(voiceMode)exitVoice();widget.classList.remove('open')}else openChat()};
  q('.open-chat').onclick=openChat;
  q('.hint-close').onclick=()=>{hint.classList.add('hidden');dismissed=true;sessionStorage.setItem('skynetMascotDismissed','1')};
  q('.close-chat').onclick=()=>{if(voiceMode)exitVoice();widget.classList.remove('open')};
  function openVoice(){openChat();startRecording()}
  q('.mic').onclick=openVoice;
  // Контекст сохраняется в локальном хранилище расширения.
  const history=[]; let tariffs=[], socket=null, ready=null, responseNode=null, busy=false, tariffRecommendationPending=false, lastUserText='', capturedAddress='', capturedPhone='', orderStatus='not_created', tariffStatus='not_requested', autoAddress='', autoPhone='';
  let selectedTariffId='',recommendedTariffId='',pendingRouterChoices=null;const renderedTariffIds=new Set();
  const fieldVersions={phone:0,address:0}; let pendingFormRequest=null;
  let discardAudioInput=false, liveTranscript=null, recording=null, recognized=[], partial='', playback=null, awaitingSpeech=false, startingMic=false, voiceMode=false, nextAudioTime=0, audioQueue=Promise.resolve(), audioTimer=null, audioSources=[];
  function updateVoiceControls(active){
    q('.mic').hidden=active;input.disabled=active;
    input.placeholder=active?'Голосовой режим':'Напишите сообщение...';
    const button=q('.send');button.innerHTML='<img alt=\"\" src=\"'+chrome.runtime.getURL(active?'icons/square.svg':'icons/arrow-up.svg')+'\">';
    button.setAttribute('aria-label',active?'Завершить голосовой режим':'Отправить');
  }
  function exitVoice(){
    voiceMode=false;updateVoiceControls(false);clearTimeout(audioTimer);
    for(const source of audioSources){try{source.stop()}catch{}}audioSources=[];
    if(recording)stopRecording(true);
    else if(busy){transmit({type:'response.cancel'});busy=false;responseNode=null}
  }
  q('.foot').textContent='Сообщения обрабатываются помощником';
  q('.body > .msg').textContent='Привет! Расскажите, как вы пользуетесь интернетом.';
  function setState(next){if(frames[next]){state=next;frame=0;render()}}
  const seenSessionEntries=new Set();let applyingSession=false,sessionReady=Promise.resolve();
  function sessionCall(payload){return chrome.runtime.sendMessage(payload).catch(()=>null)}
  function savePatch(patch){if(!applyingSession)sessionCall({type:'session.patch',patch})}
  function saveEntry(entry,historyEntry){if(!applyingSession){seenSessionEntries.add(entry.id);return sessionCall({type:'session.append',entry,history:historyEntry})}return Promise.resolve(null)}
  function message(text,user=false,role=null){const el=document.createElement('div');el.className='msg'+(user?' user':'');el.textContent=text;messages.appendChild(el);el.scrollIntoView({block:'nearest'});el.sessionId=crypto.randomUUID();if(text){const safe=(!test.hidden&&!tq('.code-area').hidden&&user)?'Код или сообщение получены':text;el.sessionWrite=saveEntry({id:el.sessionId,kind:'message',text:safe,user},role&&safe===text?{role,content:text}:null)}return el}
  function saveAssistant(el,text){if(!el.sessionId)el.sessionId=crypto.randomUUID();saveEntry({id:el.sessionId,kind:'message',text,user:false},{role:'assistant',content:text})}
  function applySession(state){
    if(!state)return;applyingSession=true;
    try{
      if(Array.isArray(state.history)){history.splice(0,history.length,...state.history.filter(x=>x&&['user','assistant'].includes(x.role)&&typeof x.content==='string').slice(-40))}
      if(Array.isArray(state.tariffs))tariffs=state.tariffs;
      if(typeof state.selectedTariffId==='string')selectedTariffId=state.selectedTariffId;
      if(typeof state.recommendedTariffId==='string')recommendedTariffId=state.recommendedTariffId;
      if(typeof state.orderStatus==='string'&&!orderInFlight)orderStatus=state.orderStatus==='pending'?'unknown':state.orderStatus;
      if(typeof state.tariffStatus==='string')tariffStatus=state.tariffStatus==='loading'?'error':state.tariffStatus;
      if(typeof state.phone==='string'&&root.activeElement!==tq('#order-phone')){tq('#order-phone').value=state.phone;autoPhone=state.phone;capturedPhone=state.phone}
      if(typeof state.address==='string'&&root.activeElement!==tq('#order-address')){tq('#order-address').value=state.address;autoAddress=state.address;capturedAddress=state.address}
      if(state.houseId&&state.houseLabel)houseSelect.replaceChildren(new Option(state.houseLabel,state.houseId,true,true));
      else if(state.houseId==='')houseSelect.replaceChildren(new Option('Адрес не выбран',''));
      for(const entry of state.timeline||[]){if(!entry||!entry.id||seenSessionEntries.has(entry.id))continue;seenSessionEntries.add(entry.id);
        if(entry.kind==='message'&&typeof entry.text==='string')message(entry.text,!!entry.user);
        else if(entry.kind==='form')showAddressForm(false);
        else if(entry.kind==='tariff')renderTariffCard(entry.tariffId);
        else if(entry.kind==='sources')renderRouterSources(entry.sources);
      }
      if(state.formOpen&&test.hidden)showAddressForm(false);
      updateButton();
      if(orderStatus==='unknown')status.textContent='Статус заявки нужно проверить в SkyNet перед повторной отправкой.';
    }finally{applyingSession=false}
  }

  function showLiveTranscript(text){
    if(!text.trim())return;
    if(!liveTranscript)liveTranscript=message('',true);
    liveTranscript.textContent=text;liveTranscript.scrollIntoView({block:'nearest'});
  }
  function connect(){
    if(socket && socket.readyState===WebSocket.OPEN)return Promise.resolve();
    if(ready)return ready;
    ready=new Promise((resolve,reject)=>{
      socket=new WebSocket('ws://127.0.0.1:8000/ws');
      socket.onopen=()=>resolve();
      socket.onerror=()=>reject(new Error('Не удалось подключиться к серверу помощника.'));
      socket.onclose=()=>{voiceMode=false;updateVoiceControls(false);ready=null;socket=null;busy=false;awaitingSpeech=false;if(recording)stopRecording(false)};
      socket.onmessage=e=>handleEvent(JSON.parse(e.data));
    }).catch(e=>{ready=null;throw e});return ready;
  }
  function transmit(data){if(socket && socket.readyState===WebSocket.OPEN)socket.send(JSON.stringify(data))}
  function handleEvent(e){
    if(e.type==='state.changed'){if(e.state!=='idle'||!playback||nextAudioTime<=playback.currentTime)setState(e.state);if(e.state==='idle'||e.state==='error'){busy=false;if(e.state==='idle' && tariffRecommendationPending){tariffRecommendationPending=false;setTimeout(()=>send('Заявка создана, тарифы получены. Сообщи об успехе и подбери лучший тариф из списка с учётом моих потребностей.',voiceMode,true),200)}}}
    if(e.type==='router.searching'){message('Ищу характеристики роутера на сайте производителя…');}
    if(e.type==='ui.action' && e.action==='router_candidates'){renderRouterCandidates(e.brand,e.candidates);}
    if(e.type==='ui.action' && e.action==='router_sources'){renderRouterSources(e.sources);}
    if(e.type==='ui.action' && e.action==='recommend_tariff'){renderTariffCard(e.tariff_id);}
    if(e.type==='ui.action' && e.action==='open_address_form'){showAddressForm();}
    if(e.type==='ui.action' && e.action==='form_data' && e.fields && pendingFormRequest?.id===e.request_id){
      const versions={};
      if(typeof e.fields.address==='string' && e.fields.address.trim()){capturedAddress=e.fields.address.trim().slice(0,200);versions.address=pendingFormRequest.address}
      if(typeof e.fields.phone==='string' && e.fields.phone.trim()){const raw=e.fields.phone.trim().slice(0,200);capturedPhone=formatPhone(raw)||raw;versions.phone=pendingFormRequest.phone}
      showAddressForm(false);
      applyCapturedData(versions);
      if(Object.hasOwn(versions,'phone') && versions.phone===fieldVersions.phone && !phoneDigits())status.textContent='Не удалось распознать полный номер. Уточните его или введите в формате +7 (___) ___-__-__.';
    }
    if(e.type==='transcript.partial' && !discardAudioInput){if(recording && e.text.trim()){recording.heardSpeech=true;recording.lastSpeech=performance.now()}partial=e.text;const text=[...recognized,partial].filter(Boolean).join(' ');prefillFromMessage(text);showLiveTranscript(text)}
    if(e.type==='transcript.final' && !discardAudioInput){if(recording && e.text.trim()){recording.heardSpeech=true;recording.lastSpeech=performance.now()}recognized.push(e.text);partial='';const text=recognized.join(' ');prefillFromMessage(text);showLiveTranscript(text)}
    if(e.type==='audio.input.ended'){awaitingSpeech=false;if(discardAudioInput){discardAudioInput=false;recognized=[];partial='';if(liveTranscript)liveTranscript.remove();liveTranscript=null;return}const text=[...recognized,partial].filter(Boolean).join(' ').trim(),node=liveTranscript;recognized=[];partial='';liveTranscript=null;if(text)send(text,voiceMode,false,node);else{if(node)node.remove();if(voiceMode){voiceMode=false;updateVoiceControls(false);message('Не удалось разобрать речь. Попробуйте ещё раз.')}}}
    if(e.type==='assistant.text.delta'){if(!responseNode)responseNode=message('');responseNode.textContent+=e.text;responseNode.scrollIntoView({block:'nearest'})}
    if(e.type==='assistant.text.final'){if(!responseNode)responseNode=message('');responseNode.textContent=e.text;history.push({role:'assistant',content:e.text});saveAssistant(responseNode,e.text);responseNode=null}
    if(e.type==='audio.start'){nextAudioTime=0;audioQueue=Promise.resolve()}
    if(e.type==='audio.chunk' && voiceMode){setState('speaking');audioQueue=audioQueue.then(()=>voiceMode?playAudioChunk(e.data,24000):undefined);}
    if(e.type==='audio.end')audioQueue=audioQueue.then(()=>{const delay=playback?Math.max(0,(nextAudioTime-playback.currentTime)*1000):0;audioTimer=setTimeout(()=>{if(voiceMode){busy=false;startRecording()}},delay+150)});
    if(e.type==='error'){voiceMode=false;updateVoiceControls(false);awaitingSpeech=false;busy=false;responseNode=null;if(liveTranscript){liveTranscript.remove();liveTranscript=null;}message(e.message);if(recording)stopRecording(false)}
  }
  async function send(text,voiceAnswer=false,systemTrigger=false,voiceNode=null){await sessionReady;text=text.trim();if(!text||busy)return;
    if(pendingRouterChoices){const index=parseRouterChoice(text,pendingRouterChoices.candidates.length);if(index<0 && pendingRouterChoices.candidates.length>1 && /^(да|подтверждаю|это мой)[.!? ]*$/i.test(text.trim())){if(voiceNode)voiceNode.remove();message(text,true);const prompt=pendingRouterChoices.candidates.length===2?'Уточните, пожалуйста: первый или второй вариант?':'Уточните, пожалуйста: первый, второй или третий вариант?';message(prompt);if(voiceAnswer&&voiceMode){try{await connect();transmit({type:'speech.say',request_id:crypto.randomUUID(),text:prompt})}catch(e){message(e.message)}}return}if(index>=0){const selected=pendingRouterChoices.candidates[index];pendingRouterChoices.panel.querySelectorAll('button').forEach(b=>b.disabled=true);pendingRouterChoices=null;if(voiceNode)voiceNode.remove();const entry=message(text,true,'user');await entry.sessionWrite;return send('Мой роутер '+selected.brand+' '+selected.model,voiceAnswer,true)}if(/^(нет|не мой|нет такого|ни один)[.!? ]*$/i.test(text.trim())){pendingRouterChoices=null}}
    if(await handleOrderMessage(text,voiceNode)){if(tariffStatus!=='received'){message(status.textContent);if(voiceAnswer && voiceMode){try{await connect();transmit({type:'speech.say',request_id:crypto.randomUUID(),text:status.textContent.slice(0,500)})}catch(e){message(e.message)}}}return;}
    const chosenTariff=resolveTariffSelection(text,history,recommendedTariffId,tariffs);if(chosenTariff){selectedTariffId=chosenTariff;savePatch({selectedTariffId})}
    busy=true;lastUserText=text;if(!systemTrigger){prefillFromMessage(text);const entry=voiceNode||message(text,true,'user');if(voiceNode){entry.textContent=text;const safe=(!test.hidden&&!tq('.code-area').hidden)?'Код или сообщение получены':text;entry.sessionWrite=saveEntry({id:entry.sessionId,kind:'message',text:safe,user:true},safe===text?{role:'user',content:text}:null)}input.value='';const saved=await entry.sessionWrite;if(saved?.state?.history)history.splice(0,history.length,...saved.state.history)}try{await connect();const requestId=crypto.randomUUID();pendingFormRequest={id:requestId,...fieldVersions};transmit({type:'text.message',request_id:requestId,text,history:history.slice(-40),tariffs,workflow:{form_open:!test.hidden,address_selected:!!houseSelect.value,phone_verified:!!verifiedPhone&&verifiedPhone===phoneDigits(),order_status:orderStatus,tariff_status:tariffStatus,selected_tariff_id:selectedTariffId,form_address:tq('#order-address').value.slice(0,200),form_phone:tq('#order-phone').value.slice(0,40)},voice:voiceAnswer});if(systemTrigger)history.push({role:'user',content:text})}catch(e){busy=false;message(e.message)}}
  q('form').onsubmit=e=>{e.preventDefault();if(voiceMode)exitVoice();else send(input.value)};
  async function playAudioChunk(encoded,rate){try{if(!playback)playback=new AudioContext();await playback.resume();const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));if(!bytes.length)return;const view=new DataView(bytes.buffer);const buffer=playback.createBuffer(1,Math.floor(bytes.length/2),rate);const out=buffer.getChannelData(0);for(let i=0;i<out.length;i++)out[i]=view.getInt16(i*2,true)/32768;const source=playback.createBufferSource();source.buffer=buffer;source.connect(playback.destination);const start=Math.max(playback.currentTime+.03,nextAudioTime);source.start(start);nextAudioTime=start+buffer.duration;audioSources.push(source);source.onended=()=>{audioSources=audioSources.filter(x=>x!==source)}}catch(e){voiceMode=false;updateVoiceControls(false);message('Не удалось воспроизвести звук.')}}
  function stopRecording(sendEnd=true){if(!recording)return;recording.node.disconnect();recording.source.disconnect();recording.stream.getTracks().forEach(t=>t.stop());recording.context.close();recording=null;if(sendEnd){awaitingSpeech=true;transmit({type:'audio.end'})}}
  async function startRecording(){
    if(recording){stopRecording();return}if(busy||awaitingSpeech||startingMic)return;
    voiceMode=true;updateVoiceControls(true);if(!playback)playback=new AudioContext();playback.resume();startingMic=true;try{await connect();const stream=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true}});if(!voiceMode){stream.getTracks().forEach(t=>t.stop());return}const context=new AudioContext();await context.resume();const source=context.createMediaStreamSource(stream);const node=context.createScriptProcessor(4096,1,1);recording={stream,context,source,node,started:performance.now(),lastSpeech:0,heardSpeech:false};recognized=[];partial='';transmit({type:'audio.start'});source.connect(node);node.connect(context.destination);node.onaudioprocess=e=>{if(!recording)return;const input=e.inputBuffer.getChannelData(0);let energy=0;for(const sample of input)energy+=sample*sample;const rms=Math.sqrt(energy/input.length),now=performance.now();if(rms>0.018){recording.heardSpeech=true;recording.lastSpeech=now}const shouldStop=(recording.heardSpeech&&now-recording.lastSpeech>1800)||now-recording.started>60000;const ratio=context.sampleRate/16000,len=Math.floor(input.length/ratio),buffer=new ArrayBuffer(len*2),view=new DataView(buffer);for(let i=0;i<len;i++){const v=Math.max(-1,Math.min(1,input[Math.floor(i*ratio)]));view.setInt16(i*2,v<0?v*32768:v*32767,true)}const bytes=new Uint8Array(buffer);let binary='';for(const byte of bytes)binary+=String.fromCharCode(byte);transmit({type:'audio.chunk',data:btoa(binary)});if(shouldStop)stopRecording()};
    }catch(e){voiceMode=false;updateVoiceControls(false);message(e.name==='NotAllowedError'?'Разрешите доступ к микрофону в браузере.':'Не удалось включить микрофон или подключиться к серверу.');stopRecording(false)}finally{startingMic=false}
  }

  function windowTariffs(records){tariffs=records;savePatch({tariffs:records,tariffStatus:records.length?'received':'empty'});if(!records.length){tariffStatus='empty';message('SkyNet вернул пустой список тарифов. Уточните доступность у оператора.');return}tariffStatus='received';message('Тарифы по адресу получены. Помогу выбрать подходящий вариант.');if(busy)tariffRecommendationPending=true;else send('Заявка создана, тарифы получены. Сообщи об успехе и подбери лучший тариф из списка с учётом моих потребностей.',voiceMode,true);}

  function resolveTariffSelection(text,history,recommendedId,available){
    if(!recommendedId||!Array.isArray(available)||!available.some(t=>String(t.id)===String(recommendedId)))return null;
    const previous=[...history].reverse().find(x=>x&&x.role==='assistant')?.content||'';
    const proposal=/(?:ставлю|выбрать|выбираем|подключить|подключаем|выберем|оформляем)/i.test(previous);
    const normalized=text.toLowerCase().replace(/ё/g,'е');
    if(/(?:^|[\s,])(?:нет|не надо|не хочу|другой)(?:$|[\s,!.?])/.test(normalized))return null;
    const explicit=/(?:давай|беру|выбираю|выберем|хочу|подключаем|оформляем).{0,35}(?:этот тариф|его|этот вариант)/.test(normalized)||/^(?:да|подтверждаю|согласен|согласна)[.! ]*$/.test(normalized);
    const tariff=available.find(t=>String(t.id)===String(recommendedId));
    const name=String(tariff.title||tariff.name||'').toLowerCase();
    return proposal&&explicit&&name&&previous.toLowerCase().includes(name)?String(recommendedId):null;
  }
  function renderTariffCard(id){
    const tariff=tariffs.find(item=>String(item.id)===String(id));if(!tariff)return;
    recommendedTariffId=String(id);savePatch({recommendedTariffId});if(renderedTariffIds.has(String(id)))return;renderedTariffIds.add(String(id));
    const card=document.createElement('article');card.className='tariff-card';
    const badge=document.createElement('span');badge.className='tariff-badge';badge.textContent='Рекомендую';card.appendChild(badge);
    const title=document.createElement('h3');title.textContent=String(tariff.title||tariff.name||'Тариф SkyNet');card.appendChild(title);
    const speed=Number(tariff.speed_mbits??tariff.speed_mbps);if(Number.isFinite(speed)&&speed>0){const line=document.createElement('p');line.textContent='До '+speed+' Мбит/с';card.appendChild(line)}
    const price=Number(tariff.price_month), period=Number(tariff.period);if(tariff.price_month!=null&&tariff.price_month!==''&&Number.isFinite(price)&&price>=0&&Number.isFinite(period)&&period>0){const line=document.createElement('p');line.textContent=price.toLocaleString('ru-RU')+' ₽ за '+period+' дн.';card.appendChild(line)}
    const link=document.createElement('a');let target='https://skynet.ru/internet/tarify/';
    const candidate=tariff.url||tariff.link;if(typeof candidate==='string'){try{const url=new URL(candidate,'https://skynet.ru');if(url.protocol==='https:'&&(url.hostname==='skynet.ru'||url.hostname==='www.skynet.ru'))target=url.href}catch{}}
    link.href=target;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Подробнее о тарифах';card.appendChild(link);
    const choose=document.createElement('button');choose.type='button';choose.textContent='Выбрать тариф';choose.addEventListener('click',()=>{if(busy)return;selectedTariffId=String(tariff.id);savePatch({selectedTariffId});choose.disabled=true;send('Я выбираю тариф '+String(tariff.title||tariff.name||'' )+'. Помоги проверить мой роутер.',voiceMode)});card.appendChild(choose);
    messages.appendChild(card);card.scrollIntoView({block:'nearest'});saveEntry({id:crypto.randomUUID(),kind:'tariff',tariffId:String(id)});
  }
  function parseRouterChoice(text,count){
    const choice=text.trim().toLowerCase().replace(/[.!?]+$/,'').replace(/^(выбираю|выбрать|мой роутер)\s+/, '');
    const map={'первый':0,'первое':0,'один':0,'1':0,'второй':1,'второе':1,'два':1,'2':1,'третий':2,'третье':2,'три':2,'3':2};
    if((choice==='да'||choice==='это мой'||choice==='подтверждаю')&&count===1)return 0;
    return Object.hasOwn(map,choice)&&map[choice]<count?map[choice]:-1;
  }
  function pauseVoiceForRouterSelection(){if(recording||awaitingSpeech){discardAudioInput=true;if(recording)stopRecording(true);if(liveTranscript)liveTranscript.remove();liveTranscript=null;recognized=[];partial=''}}
  function renderRouterCandidates(brand,candidates){
    if(!Array.isArray(candidates))candidates=[];
    candidates=candidates.filter(c=>c&&typeof c.brand==='string'&&typeof c.model==='string'&&/^[a-z0-9 -]{2,45}$/i.test(c.model)).slice(0,3);
    const panel=document.createElement('section');panel.className='router-candidates';
    const title=document.createElement('strong');title.textContent=candidates.length?'Это ваш роутер?':'Уточните модель роутера';panel.appendChild(title);
    const help=document.createElement('p');help.textContent=candidates.length?'Выберите модель или скажите «первый», «второй» или «третий».':'Повторите название голосом или введите его вручную.';panel.appendChild(help);
    for(const candidate of candidates){const button=document.createElement('button');button.type='button';button.textContent=candidate.brand+' '+candidate.model;button.addEventListener('click',()=>{if(busy)return;pauseVoiceForRouterSelection();panel.querySelectorAll('button').forEach(b=>b.disabled=true);pendingRouterChoices=null;send('Мой роутер '+candidate.brand+' '+candidate.model,voiceMode)});panel.appendChild(button)}
    const label=document.createElement('label');label.textContent='Другая модель';const field=document.createElement('input');field.type='text';field.placeholder='Например, RT-AX58U';field.maxLength=60;label.appendChild(field);panel.appendChild(label);
    const submit=document.createElement('button');submit.type='button';submit.textContent='Проверить модель';submit.addEventListener('click',()=>{const value=field.value.trim();if(!value||busy)return;pauseVoiceForRouterSelection();pendingRouterChoices=null;panel.querySelectorAll('button').forEach(b=>b.disabled=true);send('Мой роутер '+String(brand||'')+' '+value,voiceMode)});panel.appendChild(submit);
    messages.appendChild(panel);panel.scrollIntoView({block:'nearest'});pendingRouterChoices={candidates,panel};
  }
  function renderRouterSources(sources){
    if(!Array.isArray(sources)||!sources.length)return;
    const box=document.createElement('div');box.className='router-sources';
    const label=document.createElement('strong');label.textContent='Источники о роутере';box.appendChild(label);
    for(const item of sources.slice(0,3)){try{const url=new URL(item.url);if(url.protocol!=='https:')continue;const a=document.createElement('a');a.href=url.href;a.target='_blank';a.rel='noopener noreferrer';a.textContent=String(item.title||url.hostname).slice(0,200);box.appendChild(a)}catch{}}
    messages.appendChild(box);saveEntry({id:crypto.randomUUID(),kind:'sources',sources});
  }
  const tariffStyle=document.createElement('style');tariffStyle.textContent='.tariff-card{margin:10px 0 20px;padding:16px;border:1px solid #dce8dd;border-radius:18px;background:#f6faf6;color:#27332a}.tariff-badge{display:inline-block;color:#26743d;font-size:12px;font-weight:700}.tariff-card h3{font-size:17px;margin:7px 0}.tariff-card p{margin:5px 0;line-height:1.4}.router-candidates{margin:12px 0 18px;padding:15px;border:1px solid #dce8dd;border-radius:16px;background:#f6faf6}.router-candidates p{margin:8px 0;color:#4e6353}.router-candidates button{display:block;width:100%;margin:8px 0;padding:10px;border:1px solid #b9d4be;border-radius:10px;background:white;color:#215d32;text-align:left;cursor:pointer}.router-candidates label{display:block;margin-top:12px;font-weight:600}.router-candidates input{display:block;width:100%;margin-top:5px;padding:9px;border:1px solid #b9d4be;border-radius:10px}.router-sources{margin:10px 0 16px;padding:12px;background:#f6faf6;border-radius:14px}.router-sources a{display:block;margin-top:7px;color:#26743d;overflow-wrap:anywhere}.tariff-card button{margin:10px 0 0 6px;padding:9px 12px;border:1px solid #238844;border-radius:10px;background:#fff;color:#17632f;cursor:pointer}.tariff-card a{display:inline-block;margin-top:10px;padding:9px 12px;border-radius:10px;background:#238844;color:#fff;text-decoration:none;font-weight:600}';root.appendChild(tariffStyle);

  // Реальная заявка создаётся только после проверки телефона и отдельного нажатия.
  const test = document.createElement('section');
  test.innerHTML = `<style>
    .test-order{padding:14px;border:1px solid #dbe6dc;border-radius:16px;margin:12px 0;background:#f9fcf9;color:#1e2b20;font:13px system-ui;line-height:1.45}
    .test-order h3{font-size:15px;margin:0 0 8px}.test-order p{margin:8px 0}.test-order label{display:block;margin:10px 0 4px;font-weight:650}.test-order input,.test-order select{width:100%;padding:9px;border:1px solid #b8c8bb;border-radius:9px;font:inherit;background:white;color:#17251a}.test-order button{padding:9px 12px;border:0;border-radius:9px;background:#278a48;color:white;font:inherit;font-weight:650;cursor:pointer;margin:8px 0}.test-order button:disabled{opacity:.5;cursor:not-allowed}.test-order [hidden]{display:none}.address-suggestions{max-height:180px;overflow:auto;background:#fff;border:1px solid #b8c8bb;border-radius:9px;margin-top:4px}.address-suggestions button{display:block;width:100%;text-align:left;background:white;color:#1e2b20;border-radius:0;margin:0;padding:9px 10px;font-weight:400}.address-suggestions button:hover,.address-suggestions button:focus{background:#eaf5eb}.test-order .warning{color:#684814}.test-order pre{white-space:pre-wrap;overflow-wrap:anywhere;max-height:220px;overflow:auto;background:#eef3ee;padding:10px;border-radius:8px}.test-order a{color:#186e36}
  </style><div class="test-order"><h3>Проверка заявки SkyNet</h3><p class="warning">Форма отправляет данные в SkyNet и может создать реальную заявку и привести к звонку. Используйте свой номер и адрес.</p><label for="order-address">Улица и дом</label><input id="order-address" autocomplete="off" placeholder="Например, Репищева 20" aria-autocomplete="list" aria-controls="address-suggestions" aria-expanded="false"><div id="address-suggestions" class="address-suggestions" role="listbox" hidden></div><select id="order-house" hidden aria-label="Выбранный дом"><option value="">Адрес не выбран</option></select><label for="order-phone">Ваш телефон</label><input id="order-phone" type="tel" autocomplete="tel" placeholder="+7 999 123-45-67"><button type="button" class="send-code" hidden>Подтвердить телефон</button><div class="code-area" hidden><label for="order-code">Код из SMS</label><input id="order-code" inputmode="numeric" maxlength="6" autocomplete="one-time-code"><button type="button" class="verify-code">Проверить код</button></div><p class="order-status" role="status">Введите адрес и выберите дом.</p><button type="button" class="create-order" hidden disabled>Создать реальную заявку</button><p><a href="https://skynet.ru/order/" target="_blank" rel="noopener noreferrer">Официальная форма SkyNet</a></p></div>`;
  test.hidden=true;
  const smsBlock=test.querySelector('.code-area');smsBlock.classList.add('test-order');
  const tq=x=>test.querySelector(x)||(smsBlock.matches(x)?smsBlock:smsBlock.querySelector(x)), status=tq('.order-status');
  let addressCache=null, selectedPhone=null, verifiedPhone=null, orderInFlight=false, orderConsent=null, announcedConsent='';
  function showAddressForm(prefill=true){if(!test.hidden)return;messages.appendChild(test);test.hidden=false;saveEntry({id:crypto.randomUUID(),kind:'form'});savePatch({formOpen:true});if(prefill)applyCapturedData();test.scrollIntoView({block:'nearest',behavior:'smooth'})}
  function showSmsPrompt(){
    if(!smsBlock.hidden)return;
    message('Введите код из SMS или продиктуйте его голосом.');
    messages.appendChild(smsBlock);smsBlock.hidden=false;smsBlock.scrollIntoView({block:'nearest',behavior:'smooth'});
  }
  function prefillFromMessage(text){
    const phone=text.match(/(?:\+?7|8)[\s()\-]*\d(?:[\s()\-]*\d){9}/);
    if(phone)capturedPhone=formatPhone(phone[0])||phone[0];
    else if(/телефон|номер/i.test(text)){const partialPhone=text.match(/(?:\+?7|8)[\s()\-]*(?:\d[\s()\-]*){2,10}/);if(partialPhone)capturedPhone=partialPhone[0].trim()}
    const withoutPhone=phone?text.replace(phone[0],''):text;
    const address=withoutPhone.match(/(?:улица|улице|улицу|ул\.?|проспект|проспекте|проспекту|пр\.?|переулок|шоссе|набережная)\s+[^,.!?;]{2,70}?\s+(?:дом\s*)?\d+[а-яa-z0-9\/\-]*/i);
    if(address)capturedAddress=address[0];
    if(!test.hidden)applyCapturedData();
  }
  function applyCapturedData(versions=null){
    const phone=tq('#order-phone'),address=tq('#order-address');
    const addressKey=value=>value.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').split(/\s+/).filter(x=>x&&!['ул','улица','улице','улицу','дом','д'].includes(x)).join(' ');
    const phoneKey=value=>{const digits=value.replace(/\D/g,'');return digits.length===11&&(digits[0]==='7'||digits[0]==='8')?digits.slice(1):digits};
    const canUpdate=(field,current,auto)=>versions ? Object.hasOwn(versions,field) && versions[field]===fieldVersions[field] : !current || current===auto;
    if(capturedPhone&&canUpdate('phone',phone.value,autoPhone)&&phone.value!==capturedPhone&&phoneKey(phone.value)!==phoneKey(capturedPhone)){phone.value=capturedPhone;autoPhone=capturedPhone;phone.dispatchEvent(new Event('input',{bubbles:true}))}
    if(capturedAddress&&canUpdate('address',address.value,autoAddress)&&address.value!==capturedAddress&&addressKey(address.value)!==addressKey(capturedAddress)){address.value=capturedAddress;autoAddress=capturedAddress;address.dispatchEvent(new Event('input',{bubbles:true}))}
  }
  function parseSmsCode(text){
    const words={'ноль':'0','нуль':'0','один':'1','одна':'1','два':'2','две':'2','три':'3','четыре':'4','пять':'5','шесть':'6','семь':'7','восемь':'8','девять':'9'};
    const cleaned=text.toLowerCase().trim().replace(/^(?:код(?: из смс)?)[\s:—-]*/,'').replace(/[.,!?]/g,' ');
    const tokens=cleaned.split(/[\s-]+/).filter(Boolean);
    if(!tokens.length||tokens.some(t=>!/^\d+$/.test(t)&&!Object.hasOwn(words,t)))return null;
    const value=tokens.map(t=>words[t]??t).join('');return /^\d{6}$/.test(value)?value:null;
  }
  async function handleOrderMessage(text,voiceNode=null){
    if(test.hidden)return false;
    const normalized=text.toLowerCase().trim().replace(/[.!?]+$/g,'');
    const choice=normalized.match(/^(?:выбираю |выбрать )?(первый|второй|третий|четв[её]ртый)$/);
    if(choice && !suggestions.hidden){
      const index={'первый':0,'второй':1,'третий':2,'четвертый':3,'четвёртый':3}[choice[1]];
      const option=suggestions.querySelectorAll('button')[index];
      if(option){if(voiceNode)voiceNode.remove();option.click();message(text,true);input.value='';status.textContent='Выбран адрес '+addressInput.value+'. Проверьте телефон и скажите подтверждаю заявку.';return true}
    }
    if(!tq('.code-area').hidden && selectedPhone===phoneDigits()){
      const digits=parseSmsCode(text);
      if(digits){
        if(voiceNode)voiceNode.remove();message('Код получен',true);input.value='';tq('#order-code').value=digits;await tq('.verify-code').onclick();
        return true;
      }
    }
    if(/^(подтверждаю заявку|подтверждаю создание заявки|создать заявку|да,? подтверждаю)$/.test(normalized) || (/^(да|подтверждаю|верно|всё верно|все верно)$/.test(normalized) && orderStatus==='not_created' && tq('.code-area').hidden && announcedConsent && announcedConsent===houseSelect.value+':'+phoneDigits())){
      const house=houseSelect.value, phone=phoneDigits();
      if(!house||!phone||orderStatus!=='not_created'){if(voiceNode)voiceNode.remove();status.textContent='Выберите точный адрес и укажите телефон перед подтверждением.';if(!suggestions.hidden){const items=[...suggestions.querySelectorAll('button')].slice(0,4);status.textContent='Найдено адресов: '+items.map((b,i)=>(i+1)+': '+b.textContent).join('; ')+'. Скажите первый, второй или выберите адрес в форме.'}message(status.textContent);return true}
      if(voiceNode)voiceNode.remove();message(text,true);input.value='';orderConsent=house+':'+phone;
      if(verifiedPhone!==phone)await tq('.send-code').onclick();
      if(orderConsent===houseSelect.value+':'+phoneDigits() && verifiedPhone===phone && orderStatus==='not_created')await tq('.create-order').onclick();
      return true;
    }
    return false;
  }
  function formatPhone(value){
    const text=String(value).trim();
    if(!/^(?:\+?7|8)?[\d\s()\-]+$/.test(text))return null;
    let digits=text.replace(/\D/g,'');
    if(digits.length===11 && (digits[0]==='7'||digits[0]==='8'))digits=digits.slice(1);
    if(!/^[3-9]\d{9}$/.test(digits))return null;
    return '+7 ('+digits.slice(0,3)+') '+digits.slice(3,6)+'-'+digits.slice(6,8)+'-'+digits.slice(8);
  }
  function phoneDigits(){const formatted=formatPhone(tq('#order-phone').value);return formatted?formatted.replace(/\D/g,'').slice(1):null}
  async function api(path,method='GET',payload=null,version='0.1'){
    const opts={method,credentials:'include',headers:{Accept:'version='+version,'X-Requested-With':'XMLHttpRequest','X-Environment':'javascript'}};
    if(payload!==null){opts.headers['Content-Type']='application/json';opts.body=JSON.stringify(payload)}
    const res=await fetch('https://skynet.ru/api'+path,opts);const obj=await res.json();if(!res.ok||obj.result==='error')throw new Error(obj.resultDesc||obj.resultCode||'Ошибка сервера');return obj;
  }
  function updateButton(){const validPhone=phoneDigits();const verified=!!verifiedPhone&&verifiedPhone===validPhone;tq('.send-code').hidden=!validPhone||verified;tq('.create-order').hidden=!verified||!tq('#order-house').value;tq('.create-order').disabled=!tq('#order-house').value||!verified||orderInFlight||orderStatus!=='not_created';
    const house=tq('#order-house').value;
    if(house&&validPhone&&orderStatus==='not_created'){
      const signature=house+':'+validPhone;
      if(announcedConsent!==signature){announcedConsent=signature;message('Проверьте адрес: '+(houseSelect.selectedOptions[0]?.textContent||tq('#order-address').value)+' и телефон: '+tq('#order-phone').value+'. Чтобы создать реальную заявку, скажите или напишите «подтверждаю заявку». С вами может связаться SkyNet.');}
    }}
  tq('#order-phone').addEventListener('blur',()=>{const field=tq('#order-phone'), formatted=formatPhone(field.value);if(formatted){field.value=formatted;autoPhone=formatted}else if(field.value.trim()){status.textContent='Введите полный номер телефона: +7 (___) ___-__-__.'}});
  tq('#order-phone').addEventListener('input',e=>{if(e.isTrusted)fieldVersions.phone++;savePatch({phone:tq('#order-phone').value});orderConsent=null;announcedConsent='';verifiedPhone=null;selectedPhone=null;tq('.code-area').hidden=true;updateButton()});tq('#order-house').addEventListener('change',updateButton);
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
    if(matches.length===1){const item=matches[0];houseSelect.replaceChildren(new Option(item.label,item.id,true,true));savePatch({houseId:item.id,houseLabel:item.label});updateButton()}
    for(const item of matches){const button=document.createElement('button');button.type='button';button.setAttribute('role','option');button.textContent=item.label;button.addEventListener('click',()=>{addressVersion++;fieldVersions.address++;orderConsent=null;announcedConsent='';addressInput.value=item.label;autoAddress=item.label;capturedAddress=item.label;houseSelect.replaceChildren(new Option(item.label,item.id,true,true));savePatch({address:item.label,houseId:item.id,houseLabel:item.label});closeSuggestions();status.textContent='Адрес выбран. Подтвердите телефон.';updateButton()});suggestions.appendChild(button)}
    suggestions.hidden=matches.length===0;addressInput.setAttribute('aria-expanded',String(matches.length>0));status.textContent=matches.length===1?'Найден один адрес. Проверьте его и телефон.':matches.length?'Выберите точный адрес из подсказок.':'Подходящий дом не найден. Уточните адрес или воспользуйтесь официальной формой.';updateButton();
  }catch(e){if(version===addressVersion){closeSuggestions();status.textContent='Ошибка поиска адреса: '+e.message}}}
  addressInput.addEventListener('input',e=>{if(e.isTrusted)fieldVersions.address++;savePatch({address:addressInput.value,houseId:'',houseLabel:''});orderConsent=null;announcedConsent='';addressVersion++;houseSelect.replaceChildren(new Option('Адрес не выбран',''));updateButton();clearTimeout(addressTimer);const version=addressVersion;addressTimer=setTimeout(()=>findAddresses(version),250)});
  addressInput.addEventListener('keydown',e=>{if(e.key==='Escape')closeSuggestions()});
  tq('.send-code').onclick=async()=>{const phone=phoneDigits();if(!phone){status.textContent='Введите корректный российский номер телефона.';return}try{status.textContent='Проверяем телефон…';const r=await api('/orders/phones/'+encodeURIComponent(phone)+'/status');if(phone!==phoneDigits())return;const d=r.data||{};if(d.status==='verified'){verifiedPhone=phone;status.textContent='Телефон уже подтверждён в этой сессии.';updateButton();return}if(d.need_captcha){status.textContent='SkyNet требует капчу. Подтвердите телефон в официальной форме и повторите проверку здесь.';return}if(d.next_send>1){selectedPhone=phone;status.textContent='Если код уже отправлен, введите его. Повторная отправка доступна позже.';showSmsPrompt();return}const sent=await api('/orders/phones/'+encodeURIComponent(phone)+'/verify','PUT',{});if(phone!==phoneDigits())return;selectedPhone=phone;if((sent.data||{}).result==='verified'){verifiedPhone=phone;status.textContent='Телефон подтверждён.';updateButton()}else{status.textContent='Если SkyNet отправил SMS, введите код.';showSmsPrompt()}}catch(e){status.textContent='Не удалось подтвердить телефон. Попробуйте ещё раз или воспользуйтесь официальной формой SkyNet.'}};
  tq('.verify-code').onclick=async()=>{
    const code=tq('#order-code').value.trim(), phone=selectedPhone;
    if(!phone||phone!==phoneDigits()||!/^\d{6}$/.test(code)){status.textContent='Введите шестизначный код для текущего номера.';return}
    try{
      status.textContent='Проверяем код…';
      const r=await api('/orders/phones/'+encodeURIComponent(phone)+'/verify','PUT',{code});
      if(phone!==selectedPhone||phone!==phoneDigits())return;
      if((r.data||{}).result==='verified'){
        verifiedPhone=phone;tq('#order-code').value='';tq('.code-area').hidden=true;
        status.textContent='Телефон подтверждён.';updateButton();
        if(orderConsent && orderConsent===houseSelect.value+':'+phone)await tq('.create-order').onclick();
      }else status.textContent='Неверный код. Проверьте SMS и продиктуйте или введите код ещё раз.';
    }catch(e){status.textContent=/(?:неверн|неправильн).{0,30}код|код.{0,30}(?:неверн|неправильн)|(?:invalid|incorrect).{0,30}code|code.{0,30}(?:invalid|incorrect)/i.test(String(e.message))?'Неверный код. Проверьте SMS и продиктуйте или введите код ещё раз.':'Не удалось проверить код. Попробуйте ещё раз или воспользуйтесь официальной формой SkyNet.'}
  };
  tq('.create-order').onclick=async()=>{
    const house=tq('#order-house').value,phone=phoneDigits();
    if(!house||!phone||verifiedPhone!==phone||orderInFlight||orderStatus!=='not_created')return;
    orderInFlight=true;const claim=await sessionCall({type:'session.claim_order'});if(!claim?.claimed){orderInFlight=false;orderStatus=claim?.state?.orderStatus||'unknown';status.textContent='Заявка уже создаётся или её статус нужно проверить в SkyNet.';updateButton();return}orderConsent=null;orderStatus='pending';updateButton();
    try{
      status.textContent='Создаём заявку в SkyNet…';
      const r=await api('/orders','POST',{home_id:Number(house),phones:[phone]},'0.3');
      const token=r.order_temp_ident;
      if(!token){orderStatus='unknown';status.textContent=r.order_exists?'SkyNet сообщил о существующей заявке.':'Не удалось подтвердить создание заявки. Проверьте её статус в SkyNet.';return}
      orderStatus='created';tariffStatus='loading';status.textContent='Заявка создана. Получаем доступные тарифы…';message(status.textContent);
      const response=await api('/orders/'+encodeURIComponent(token)+'/tarifs');
      if(!response.data||typeof response.data!=='object')throw new Error('SkyNet не вернул список тарифов');
      const records=Object.values(response.data).filter(item=>item&&typeof item==='object'&&item.id);
      status.textContent=records.length?'Заявка создана. Тарифы получены.':'Заявка создана, но список тарифов пуст. Уточните условия у SkyNet.';
      windowTariffs(records);
    }catch(e){
      if(orderStatus==='pending')orderStatus='unknown';if(tariffStatus==='loading')tariffStatus='error';
      status.textContent='Не удалось завершить запрос. Если заявка уже создана, проверьте её в SkyNet перед повторной отправкой.';
      message(status.textContent);
    }finally{orderInFlight=false;savePatch({orderStatus,tariffStatus});updateButton()}
  };

  // Панель для ручной проверки поведения и состояний во время разработки.
  const debugStyle=document.createElement('style');debugStyle.textContent=`
    .designer-toggle{position:fixed;left:12px;bottom:12px;z-index:2147483647;background:#252e28;color:white;border:0;border-radius:10px;padding:9px 12px;font:12px system-ui;cursor:pointer;box-shadow:0 4px 16px #0003}
    .designer-panel{position:fixed;left:12px;bottom:55px;z-index:2147483647;width:min(310px,calc(100vw - 24px));max-height:70vh;overflow:auto;background:white;border:1px solid #dfe8df;border-radius:16px;box-shadow:0 8px 30px #0003;padding:14px;color:#1b2820;font:13px system-ui}
    .designer-panel[hidden]{display:none}.designer-panel h3{margin:0 0 5px;font-size:15px}.designer-panel p{font-size:12px;line-height:1.4;color:#718075;margin:7px 0}.designer-grid{display:flex;flex-wrap:wrap;gap:6px}.designer-panel button{border:1px solid #d8e5d8;background:#f7faf7;border-radius:9px;padding:7px 9px;color:#275c35;font:12px system-ui;cursor:pointer}.designer-panel button:hover{background:#e4f3e5}.designer-status{padding:6px 0;font-weight:650}
  `;root.appendChild(debugStyle);
  const debug=document.createElement('aside');debug.innerHTML=`<button class="designer-toggle" type="button" aria-expanded="false"><img alt="" src="${chrome.runtime.getURL('icons/settings.svg')}"> Для дизайнера</button><div class="designer-panel" hidden><h3>Панель дизайнера</h3><p>Тестовые состояния маскота и подсказки. Данные не отправляются.</p><div class="designer-status">Состояние: ожидание</div><div class="designer-grid"><button data-debug="idle">Ожидание</button><button data-debug="greeting">Приветствие</button><button data-debug="listening">Слушает</button><button data-debug="speaking">Говорит</button><button data-debug="thinking">Думает</button><button data-debug="presenting">Результат</button><button data-debug="question">Уточнение</button><button data-debug="error">Ошибка</button></div><p>Проверить интерфейс:</p><div class="designer-grid"><button data-demo="chat">Открыть чат</button><button data-demo="voice">Голос</button><button data-demo="phone">Подсказка: телефон</button><button data-demo="tariff">Подсказка: тарифы</button><button data-demo="details">Подсказка: подробнее</button><button data-demo="reset">Сбросить скрытие</button></div></div>`;root.appendChild(debug);
  const toggle=debug.querySelector('.designer-toggle'),panel=debug.querySelector('.designer-panel');toggle.onclick=()=>{panel.hidden=!panel.hidden;toggle.setAttribute('aria-expanded',String(!panel.hidden))};
  const resetContext=document.createElement('button');resetContext.type='button';resetContext.textContent='Сбросить контекст сессии';resetContext.addEventListener('click',async()=>{resetContext.disabled=true;try{const result=await sessionCall({type:'session.reset'});if(!result?.reset)throw new Error('reset failed');history.length=0;tariffs=[];selectedTariffId='';recommendedTariffId='';capturedAddress='';capturedPhone='';autoAddress='';autoPhone='';orderStatus='not_created';tariffStatus='not_requested';verifiedPhone=null;selectedPhone=null;orderConsent=null;announcedConsent='';orderInFlight=false;test.hidden=true;smsBlock.hidden=true;addressInput.value='';tq('#order-phone').value='';houseSelect.replaceChildren(new Option('Адрес не выбран',''));q('.code-area').hidden=true;messages.replaceChildren();q('.body > .msg').textContent='Привет! Расскажите, как вы пользуетесь интернетом.';debug.querySelector('.designer-status').textContent='Контекст сессии сброшен'}catch{debug.querySelector('.designer-status').textContent='Не удалось сбросить контекст'}finally{resetContext.disabled=false}});panel.appendChild(resetContext);
  debug.querySelectorAll('[data-debug]').forEach(button=>button.onclick=()=>{state=button.dataset.debug;frame=0;render();debug.querySelector('.designer-status').textContent='Состояние: '+button.textContent});
  debug.querySelectorAll('[data-demo]').forEach(button=>button.onclick=()=>{const action=button.dataset.demo;if(action==='chat')openChat();else if(action==='voice')openVoice();else if(action==='reset'){dismissed=false;sessionStorage.removeItem('skynetMascotDismissed');sessionStorage.removeItem('skynetMascotTariffsSeen');debug.querySelector('.designer-status').textContent='Скрытие подсказок сброшено'}else{dismissed=false;widget.classList.remove('open');if(action==='phone')invite('Нужна помощь с тарифом?','Можете спросить здесь или голосом.');if(action==='tariff')invite('Не знаете, какая скорость нужна?','Помогу подобрать интернет для вашего дома.');if(action==='details')invite('Проверим этот тариф?','Узнаем, доступен ли он в вашем доме.')}});

  let timer;document.addEventListener('pointerover',e=>{if(!(e.target instanceof Element))return;const phone=e.target.closest('a[href^="tel:"]');if(!phone||phone.contains(e.relatedTarget))return;clearTimeout(timer);timer=setTimeout(()=>invite('Нужна помощь с тарифом?','Можете спросить здесь или голосом.'),650)});
  document.addEventListener('pointerout',e=>{if(e.target instanceof Element&&e.target.closest('a[href^="tel:"]'))clearTimeout(timer)});
  document.addEventListener('click',e=>{if(!(e.target instanceof Element))return;const el=e.target.closest('a,button');if(el&&/узнать подробнее/i.test(el.textContent||'')){sessionStorage.setItem('skynetMascotDetails','1');invite('Проверим этот тариф?','Узнаем, доступен ли он в вашем доме.')}},true);
  if(sessionStorage.getItem('skynetMascotDetails')==='1'){sessionStorage.removeItem('skynetMascotDetails');setTimeout(()=>invite('Проверим этот тариф?','Узнаем, доступен ли он в вашем доме.'),900)}
  const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)&&!sessionStorage.getItem('skynetMascotTariffsSeen')){sessionStorage.setItem('skynetMascotTariffsSeen','1');invite('Не знаете, какая скорость нужна?','Помогу подобрать интернет для вашего дома.');observer.disconnect()}},{threshold:.35});
  function findTariffs(){const nodes=[...document.querySelectorAll('h1,h2,h3')];const heading=nodes.find(el=>/тариф/i.test(el.textContent||''))||(location.pathname==='/'?nodes.find(el=>/^интернет$/i.test((el.textContent||'').trim())):null);if(heading){observer.observe(heading);return true}return false}
  chrome.storage.onChanged.addListener((changes,area)=>{if(area==='local'&&changes.skynet_shared_session_v1)applySession(changes.skynet_shared_session_v1.newValue)});
  sessionReady=sessionCall({type:'session.get'}).then(result=>applySession(result?.state));
  if(!findTariffs()){const watcher=new MutationObserver(()=>{if(findTariffs())watcher.disconnect()});watcher.observe(document.body,{childList:true,subtree:true});setTimeout(()=>watcher.disconnect(),15000)}
})();

