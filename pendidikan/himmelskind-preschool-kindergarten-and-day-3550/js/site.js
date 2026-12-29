/* Himmelskind School — small progressive enhancements (site works without JS) */
(function () {
  'use strict'

  /* mobile menu */
  var header = document.querySelector('[data-header]')
  var toggle = document.querySelector('[data-nav-toggle]')
  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-open')
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
      toggle.setAttribute('aria-label', open ? toggle.dataset.closeLabel : toggle.dataset.openLabel)
    })
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        header.classList.remove('is-open')
        toggle.setAttribute('aria-expanded', 'false')
        toggle.focus()
      }
    })
  }

  /* category filters (programs + gallery) */
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var list = group.parentElement.querySelector('[data-filter-list]')
    if (!list) return
    group.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-filter]')
      if (!btn) return
      var f = btn.dataset.filter
      group.querySelectorAll('[data-filter]').forEach(function (b) {
        var on = b === btn
        b.classList.toggle('is-on', on)
        b.setAttribute('aria-pressed', on ? 'true' : 'false')
      })
      list.querySelectorAll('[data-cat]').forEach(function (el) {
        var cat = el.dataset.cat
        el.hidden = !(f === 'all' || cat === f || (cat === 'all' && f === 'all'))
      })
    })
  })

  /* schedule picker -> WhatsApp link */
  document.querySelectorAll('[data-picker]').forEach(function (pk) {
    var label = pk.querySelector('[data-pick-label]')
    var link = pk.querySelector('[data-pick-link]')
    var state = {
      day: (pk.querySelector('.pk-day.is-on') || {}).dataset ? pk.querySelector('.pk-day.is-on').dataset.day : '',
      time: (pk.querySelector('.pk-time.is-on') || {}).dataset ? pk.querySelector('.pk-time.is-on').dataset.time : '',
    }
    function update() {
      label.textContent = state.day + ', ' + state.time
      var text = pk.dataset.template.replace('{day}', state.day).replace('{time}', state.time)
      link.href = 'https://wa.me/' + pk.dataset.wa + '?text=' + encodeURIComponent(text)
    }
    pk.addEventListener('click', function (e) {
      var btn = e.target.closest('.pk-opt')
      if (!btn) return
      var isDay = btn.classList.contains('pk-day')
      pk.querySelectorAll(isDay ? '.pk-day' : '.pk-time').forEach(function (b) {
        var on = b === btn
        b.classList.toggle('is-on', on)
        b.setAttribute('aria-pressed', on ? 'true' : 'false')
      })
      if (isDay) state.day = btn.dataset.day
      else state.time = btn.dataset.time
      update()
    })
  })

  /* gallery lightbox */
  var lb = document.querySelector('[data-lb]')
  var grid = document.querySelector('[data-lightbox]')
  if (lb && grid) {
    var img = lb.querySelector('[data-lb-img]')
    var cap = lb.querySelector('[data-lb-cap]')
    var idx = 0
    var last = null
    var visible = function () {
      return Array.prototype.filter.call(grid.querySelectorAll('.gbtn'), function (b) { return !b.closest('[hidden]') })
    }
    var show = function (i) {
      var items = visible()
      if (!items.length) return
      idx = (i + items.length) % items.length
      img.src = items[idx].dataset.full
      img.alt = items[idx].dataset.caption || ''
      cap.textContent = items[idx].dataset.caption || ''
    }
    var close = function () {
      lb.hidden = true
      document.body.style.overflow = ''
      if (last) last.focus()
    }
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('.gbtn')
      if (!b) return
      last = b
      show(visible().indexOf(b))
      lb.hidden = false
      document.body.style.overflow = 'hidden'
      lb.querySelector('[data-lb-close]').focus()
    })
    lb.querySelector('[data-lb-close]').addEventListener('click', close)
    lb.querySelector('[data-lb-prev]').addEventListener('click', function () { show(idx - 1) })
    lb.querySelector('[data-lb-next]').addEventListener('click', function () { show(idx + 1) })
    lb.addEventListener('click', function (e) { if (e.target === lb) close() })
    /* geser kiri/kanan di HP; dua jari (zoom) diabaikan */
    var sx = null
    var sy = 0
    lb.addEventListener('touchstart', function (e) {
      sx = e.touches.length === 1 ? e.touches[0].clientX : null
      sy = e.touches[0].clientY
    }, { passive: true })
    lb.addEventListener('touchend', function (e) {
      if (sx === null) return
      var dx = e.changedTouches[0].clientX - sx
      var dy = e.changedTouches[0].clientY - sy
      sx = null
      if (window.visualViewport && window.visualViewport.scale > 1.05) return
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) show(idx + (dx < 0 ? 1 : -1))
    }, { passive: true })
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') show(idx - 1)
      if (e.key === 'ArrowRight') show(idx + 1)
    })
  }

  /* static demo: enquiry form -> WhatsApp */
  var cf = document.querySelector('.contact-form')
  if (cf) cf.addEventListener('submit', function (e) {
    e.preventDefault()
    var g = function (n) { var el = cf.querySelector('[name="' + n + '"]'); return el ? el.value.trim() : '' }
    var id = document.documentElement.lang === 'id'
    var lines = [id ? 'Halo Himmelskind School, saya ingin bertanya.' : 'Hello Himmelskind School, I have an enquiry.',
      (id ? 'Nama orang tua: ' : "Parent's name: ") + g('parent_name'),
      (id ? 'No. WhatsApp: ' : 'WhatsApp: ') + g('whatsapp')]
    if (g('child_age')) lines.push((id ? 'Usia anak: ' : "Child's age: ") + g('child_age'))
    if (g('program')) lines.push((id ? 'Program: ' : 'Interested in: ') + g('program'))
    if (g('message')) lines.push('', g('message'))
    window.open('https://wa.me/6281388886450?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener')
  })
})()
