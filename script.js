var reqs = [
      { id: 1, t: 'موعد في المستشفى', from: 'الحي الشرقي', to: 'مستشفى المدينة', dt: 'اليوم 10:00 ص', car: 'سيارة كبيرة مجهزة', urg: true, st: 'open', own: false },
      { id: 2, t: 'رحلة ترفيهية', from: 'حي الورود', to: 'المنتزه العام', dt: 'اليوم 4:00 م', car: 'سيارة صغيرة', urg: false, st: 'open', own: false },
      { id: 3, t: 'معاملات بنكية', from: 'حي النخيل', to: 'البنك الأهلي', dt: 'غداً 9:00 ص', car: 'سيارة صغيرة', urg: false, st: 'open', own: false }
    ];
    var nid = 4;
    function $(i) { return document.getElementById(i) }
    function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML }
    function go(v) {
      document.querySelectorAll('.view').forEach(function (e) { e.classList.toggle('on', e.id === v) });
      document.querySelectorAll('nav button[data-v]').forEach(function (b) { b.classList.toggle('on', b.dataset.v === v) });
      window.scrollTo(0, 0); render();
    }
    document.querySelectorAll('nav button[data-v]').forEach(function (b) { b.onclick = function () { go(b.dataset.v) } });
    function toast(m) { var t = $('toast'); t.textContent = m; t.classList.add('s'); setTimeout(function () { t.classList.remove('s') }, 2200) }
    function stTag(r) { return r.st === 'open' ? '<span class="tag">بانتظار متطوع</span>' : '<span class="tag ok">تم القبول ✔</span>' }
    function card(r, btn) {
      return '<div class="req"><b>' + esc(r.t) + '</b> ' + (r.urg ? '<span class="tag u">عاجل</span> ' : '') + stTag(r) +
        '<div class="meta">من ' + esc(r.from) + ' ← إلى ' + esc(r.to) + '<br>🕒 ' + esc(r.dt) + ' · 🚐 ' + esc(r.car) + '</div>' + (btn || '') + '</div>';
    }
    function render() {
      var mine = reqs.filter(function (r) { return r.own });
      $('u-list').innerHTML = mine.length ? mine.map(function (r) { return card(r) }).join('') : '<div class="empty">لا توجد رحلات بعد. أرسل أول طلب لك.</div>';
      var open = reqs.filter(function (r) { return r.st === 'open' }), acc = reqs.filter(function (r) { return r.st === 'acc' });
      $('v-open').innerHTML = open.length ? open.map(function (r) { return card(r, '<button class="btn" onclick="accept(' + r.id + ')">قبول الطلب</button>') }).join('') : '<div class="empty">لا توجد طلبات حالياً 💚</div>';
      $('v-mine').innerHTML = acc.length ? acc.map(function (r) { return card(r, '<a class="btn o" href="tel:19000" style="text-decoration:none;display:inline-block">📞 تواصل مع المستفيد</a>') }).join('') : '<div class="empty">لم تقبل أي طلب بعد.</div>';
      $('s-done').textContent = acc.length; $('s-open').textContent = open.length;
    }
    function accept(id) { reqs.forEach(function (r) { if (r.id === id) r.st = 'acc' }); toast('تم قبول الطلب، شكراً لعطائك 💚'); render() }
    $('u-send').onclick = function () {
      var f = $('u-from').value.trim(), t = $('u-to').value.trim(), d = $('u-dt').value;
      if (!f || !t || !d) { toast('الرجاء تعبئة الموقع والوجهة والموعد'); return }
      reqs.unshift({ id: nid++, t: $('u-type').value, from: f, to: t, dt: d.replace('T', ' '), car: $('u-car').value, urg: $('u-urg').checked, st: 'open', own: true });
      ['u-from', 'u-to', 'u-dt', 'u-note'].forEach(function (i) { $(i).value = '' }); $('u-urg').checked = false;
      toast('تم إرسال طلبك، سيصلك متطوع قريباً'); render();
    };
    $('theme').onclick = function () {
      var r = document.documentElement, dark = r.dataset.theme === 'dark' || (!r.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
      r.dataset.theme = dark ? 'light' : 'dark';
    };
    render();
