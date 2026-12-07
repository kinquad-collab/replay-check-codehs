(() => {
  const BID = 'kkReplayBtn';
  function sync() {
    const onReplay = /\/code_replay\//.test(location.pathname);
    let b = document.getElementById(BID);
    if (onReplay && !b) {
      b = document.createElement('button');
      b.id = BID;
      b.textContent = 'Replay Check v3.2';
      b.style.cssText = 'position:fixed;bottom:18px;right:18px;z-index:2147483646;padding:10px 16px;background:#1F3864;color:#fff;border:0;border-radius:6px;font:600 13px system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.3);cursor:pointer';
      b.onclick = () => window.__replayCheckRun();
      document.body.appendChild(b);
    } else if (!onReplay && b) b.remove();
  }
  sync();
  setInterval(sync, 1000);
})();
