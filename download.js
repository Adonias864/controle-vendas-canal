(() => {
  const read = async path => {
    const r = await fetch(path, {cache:'no-cache', redirect:'error'});
    if (!r.ok) throw Error('manifest unavailable');
    const data = await r.json();
    if (data.product !== 'com.sublimart.vendas.mobile' || typeof data.version !== 'string' ||
        !/^\d+\.\d+\.\d+$/.test(data.version)) throw Error('unexpected release');
    return data;
  };
  const text = (id, value) => { document.getElementById(id).textContent = value; };
  read('./app-mobile/native.json').then(m => {
    if (m.schema !== 1 || typeof m.sha256 !== 'string' || !/^[0-9a-f]{64}$/.test(m.sha256) ||
        !Number.isSafeInteger(m.bytes) || m.bytes <= 0) return;
    document.getElementById('download').href = './app-mobile/apk/' + m.sha256 + '.apk';
    text('native-version', m.version);
    text('apk-size', new Intl.NumberFormat('pt-BR').format(Math.round(m.bytes / 1024)) + ' KB');
    text('checksum', m.sha256);
  }).catch(() => {});
  read('./app-mobile/release.json').then(m => { if (m.schema === 2) text('ui-version', m.version); }).catch(() => {});
})();
