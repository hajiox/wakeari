// 公式店へ移るクリックだけを計測。購入イベントはMakeShopの注文完了時だけ送信する。
;(function () {
  'use strict'
  var store = 'G-0D3PP630RY'
  var host = 'www.aizubrandhall.com'
  var variant = 'legacy'
  var routes = {"/":"wakeari"}
  function page() {
    return routes[location.pathname.replace(/\/+$/, '') || '/']
  }
  if (window.__aizuOfficialLink) return
  window.__aizuOfficialLink = true
  var configured = false
  function setup() {
    if (configured || !page() || typeof window.gtag !== 'function') return
    // 別グループに分け、既存のモール遷移を公式店へ転送しない。
    window.gtag('config', store, {
      groups: 'aizuOfficial',
      send_page_view: false,
      linker: { domains: [host], accept_incoming: true }
    })
    configured = true
  }
  function linkFor(e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]')
    if (!a || a.origin !== 'https://' + host || a.username || a.password) return
    return a
  }
  function track(e) {
    var link = linkFor(e)
    if (!link || !page() || e.defaultPrevented || (e.type === 'auxclick' && e.button !== 1)) return
    setup()
    if (!configured) return
    var sku = /^\/view\/item\/(\d{12})\/?$/.exec(link.pathname)
    var position = link.getAttribute('data-shop-position') ||
      (link.closest('.plan') ? 'plan' : link.closest('footer,.footer') ? 'footer' : 'shop')
    window.gtag('event', 'lp_makeshop_click', {
      send_to: store,
      lp_variant: variant,
      lp_item_id: sku ? sku[1] : page(),
      cta_location: page() + '_' + position,
      transport_type: 'beacon'
    })
  }
  setup()
  window.addEventListener('load', setup, { once: true })
  document.addEventListener('pointerdown', function(e) { if (linkFor(e)) setup() }, true)
  document.addEventListener('click', track, true)
  document.addEventListener('auxclick', track, true)
})()
