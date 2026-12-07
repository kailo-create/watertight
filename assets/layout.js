// 全站共用：上方選單、結尾 CTA、頁尾。改這裡，每一頁都會一起變。
(function () {
  var BRAND = '<img class="mark-img" src="assets/logo.svg" alt="">滴水不漏 <span class="en">Watertight</span>';
  var page = document.body.getAttribute('data-page') || '';
  function on(p) { return page === p ? ' class="on"' : ''; }

  var header = document.getElementById('site-header');
  if (header) {
    header.className = 'site-header';
    header.innerHTML =
      '<div class="wrap">' +
        '<a class="logo" href="index.html">' + BRAND + '</a>' +
        '<button class="menu-btn" aria-label="選單" onclick="this.closest(\'header\').classList.toggle(\'open\')">選單 ☰</button>' +
        '<nav class="nav">' +
          '<a href="solutions.html"' + on('solutions') + '>能力模組</a>' +
          '<div class="dd" tabindex="0"><span>適合誰 ▾</span><div class="menu">' +
            '<a href="for-owners.html">給老闆</a>' +
            '<a href="for-managers.html">給業務主管</a>' +
          '</div></div>' +
          '<a href="pricing.html"' + on('pricing') + '>導入與費用</a>' +
          '<a href="about.html"' + on('about') + '>我的工作方式</a>' +
          '<a href="personal.html">個人學 AI</a>' +
          '<a class="btn-s" href="readiness.html">2 分鐘自評</a>' +
        '</nav>' +
      '</div>';
  }

  if (header) {
    header.insertAdjacentHTML('afterend',
      '<a class="mission-strip" href="about.html#mission"><span class="ms-in">' +
        '<img src="assets/logo.svg" alt="">' +
        '<span class="ms-text">讓每一張單，都不在沒人注意的時候流走。</span>' +
      '</span></a>');
  }

  var closing = document.getElementById('site-closing');
  if (closing) {
    closing.className = 'closing';
    closing.innerHTML =
      '<div class="wrap">' +
        '<h2>先找出正在流走的那幾張單</h2>' +
        '<p class="sub">聊一次，看看你們的業績在哪裡漏掉。不收費，現在不適合我會直接說。</p>' +
        '<div class="ctas">' +
          '<a class="cta" href="readiness.html">2 分鐘看看你的狀況</a>' +
          '<a class="cta ghost" href="contact.html">直接聊一次</a>' +
        '</div>' +
      '</div>';
  }

  var footer = document.getElementById('site-footer');
  if (footer) {
    footer.className = 'site-footer';
    footer.innerHTML =
      '<div class="wrap"><div class="cols">' +
        '<div><b class="logo">' + BRAND + '</b>讓每一張單，都不在沒人注意的時候流走。<br>台灣・業務團隊的 AI 營運服務</div>' +
        '<div><b>能做什麼</b><a href="solutions.html">能力模組</a><a href="for-owners.html">給老闆</a><a href="for-managers.html">給業務主管</a></div>' +
        '<div><b>從這裡開始</b><a href="readiness.html">2 分鐘自評</a><a href="pricing.html">導入與費用</a><a href="contact.html">先聊一次</a></div>' +
        '<div><b>關於</b><a href="about.html">我的工作方式</a><a href="personal.html">個人學 AI（入門包）</a></div>' +
      '</div><div class="copy">© 滴水不漏 Watertight</div></div>';
  }
})();
