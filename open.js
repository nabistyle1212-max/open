// アラートのリンク（https）から、PCのClaudeアプリのセッションを開くだけのページ。
// 飛び先は claude://claude.ai/epitaxy/ に固定し、local_＋決まった形の番号以外は飛ばない。
// 番号は # の後ろに置くので、サーバーには送られない。
(function () {
  var id = location.hash.slice(1);
  var msg = document.getElementById('msg');
  if (!/^local_[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id)) {
    msg.textContent = 'リンクの形が正しくありません。';
    return;
  }
  var url = 'claude://claude.ai/epitaxy/' + id;
  var a = document.getElementById('open');
  a.href = url;
  a.hidden = false;
  location.href = url;
})();
