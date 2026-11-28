(() => {
  const host = document.getElementById('skynet-mascot-demo-host');
  const root = host?.shadowRoot;
  const panel = root?.querySelector('.design-debug');
  if (!host || !root || !panel) return;

  const defaults = {colorPrimary:'#278a48',colorSurface:'#ffffff',colorText:'#202922',colorBorder:'#dfe5dd',radiusPanel:24,radiusControl:12,spaceComponent:16,spaceSection:24};
  const variables = {colorPrimary:'--sk-color-primary',colorSurface:'--sk-color-surface',colorText:'--sk-color-text',colorBorder:'--sk-color-border',radiusPanel:'--sk-radius-panel',radiusControl:'--sk-radius-control',spaceComponent:'--sk-space-component',spaceSection:'--sk-space-section'};
  const colors = new Set(['colorPrimary','colorSurface','colorText','colorBorder']);
  const form = panel.querySelector('form');
  const toggle = panel.querySelector('.design-debug__toggle');
  let values = {...defaults};

  const cssValue = (key,value) => colors.has(key) ? value : `${value}px`;
  function syncIframe(){root.querySelector('.demo-workflow iframe')?.contentWindow?.postMessage({type:'skynet-design-tokens',values},'*')}
  function render(){
    for(const [key,variable] of Object.entries(variables)){
      host.style.setProperty(variable,cssValue(key,values[key]));
      const input=form.elements.namedItem(key);if(input)input.value=values[key];
      const output=form.querySelector(`[data-output="${key}"]`);if(output)output.value=`${values[key]} px`;
    }
    syncIframe();
  }
  const save=()=>chrome.storage.local.set({skynetDesignTokens:values});
  toggle.addEventListener('click',()=>{const open=form.hidden;form.hidden=!open;toggle.setAttribute('aria-expanded',String(open))});
  form.addEventListener('input',event=>{const input=event.target;if(!(input instanceof HTMLInputElement)||!(input.name in defaults))return;values[input.name]=input.type==='range'?Number(input.value):input.value;render();save()});
  form.querySelector('[data-reset]').addEventListener('click',()=>{values={...defaults};render();save()});
  window.addEventListener('message',event=>{if(event.data==='skynet-workflow-ready')syncIframe()});
  chrome.storage.local.get('skynetDesignTokens',result=>{values={...defaults,...result.skynetDesignTokens};render()});
})();
