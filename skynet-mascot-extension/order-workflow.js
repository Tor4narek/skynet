(() => {
  const months = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  const normalize = text => text.toLowerCase().replace(/ё/g, 'е').trim();

  function orderSummary(state) {
    const facts = [];
    if (state.orderStatus === 'created') facts.push('Заявка создана.');
    if (state.savedTariff?.title) facts.push('Тариф в заявке — «' + state.savedTariff.title + '».');
    if (state.savedEquipment?.model) facts.push('Роутер в заявке — ' + state.savedEquipment.model + (Number.isFinite(state.savedEquipment.price_rub) ? ' за ' + state.savedEquipment.price_rub + ' ₽' : '') + '.');
    if (state.selectedInstallation) facts.push('Время подключения сохранено — ' + slotLabel(state.selectedInstallation) + '.');
    return facts.join(' ');
  }

  function slotLabel(slot) {
    const [, month, day] = slot.date.split('-').map(Number);
    return day + ' ' + months[month - 1] + ', ' + slot.time;
  }

  function orderDevice(item, catalog) {
    const compact = value => normalize(value).replace(/[^a-zа-я0-9]/g, '');
    const model = compact(item.model);
    const matches = catalog.filter(device => typeof device?.title === 'string' && compact(device.title).includes(model)
      && Number.isSafeInteger(Number(device.id)) && Number(device.id) > 0 && Number(device.price) === item.price_rub);
    if (matches.length !== 1) return null;
    return {id: Number(matches[0].id), count: Math.max(1, Number(matches[0].min_count) || 1)};
  }

  globalThis.SkyNetOrderWorkflow = {orderSummary, slotLabel, orderDevice};
})();
