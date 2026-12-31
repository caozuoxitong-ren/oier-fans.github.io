/* ============================================================
 * 让指定站内链接在新标签页打开
 * 用法：以后想让新的网页也在新标签页打开，只需在下面的列表里
 *      加一行文件名（或路径片段、导航显示文字），保存即可
 * ============================================================ */
(function () {
  var NEW_TAB_TARGETS = [
    'gesp-cpp-practice.html'//,   // GESP训练平台
    // 'yimaishuzhitu.html'        // 义脉树枝图
  ];

  function matches(a) {
    var href = a.getAttribute('href') || '';
    var decoded = href;
    try { decoded = decodeURIComponent(href); } catch (e) {}
    var text = (a.textContent || '').trim();
    for (var i = 0; i < NEW_TAB_TARGETS.length; i++) {
      var key = NEW_TAB_TARGETS[i];
      if (!key) continue;
      if (decoded.indexOf(key) !== -1 || text === key) return true;
    }
    return false;
  }

  function apply() {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (matches(a)) {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      }
    }
  }

  apply();
  document.addEventListener('DOMContentLoaded', apply);
})();
