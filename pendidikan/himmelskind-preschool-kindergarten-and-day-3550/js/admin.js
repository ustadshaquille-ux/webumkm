/* Himmelskind admin — small helpers */
(function () {
  'use strict'

  /* confirm before destructive actions */
  document.addEventListener('submit', function (e) {
    var f = e.target
    if (f.dataset && f.dataset.confirm && !window.confirm(f.dataset.confirm)) e.preventDefault()
  })

  /* mobile sidebar */
  var toggle = document.querySelector('[data-side-toggle]')
  var scrim = document.querySelector('[data-side-close]')
  function setSide(open) {
    document.body.classList.toggle('side-open', open)
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
  }
  if (toggle) toggle.addEventListener('click', function () { setSide(!document.body.classList.contains('side-open')) })
  if (scrim) scrim.addEventListener('click', function () { setSide(false) })
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setSide(false) })

  /* auto-hide toast */
  var toast = document.querySelector('[data-toast]')
  if (toast) setTimeout(function () { toast.style.transition = 'opacity .4s'; toast.style.opacity = '0'; setTimeout(function () { toast.remove() }, 400) }, 5000)

  /* image preview */
  document.querySelectorAll('[data-img-field]').forEach(function (box) {
    var input = box.querySelector('[data-img-input]')
    var prev = box.querySelector('[data-img-preview]')
    if (!input || !prev) return
    input.addEventListener('change', function () {
      var f = input.files && input.files[0]
      if (!f) return
      if (f.size > 5 * 1024 * 1024) { alert('Ukuran gambar maksimal 5 MB.'); input.value = ''; return }
      var url = URL.createObjectURL(f)
      prev.innerHTML = ''
      var img = document.createElement('img')
      img.src = url
      img.alt = ''
      prev.appendChild(img)
    })
  })

  /* slug from title */
  var src = document.querySelector('[data-slug-source]')
  var dst = document.querySelector('[data-slug-target]')
  if (src && dst) {
    var touched = dst.value.length > 0
    dst.addEventListener('input', function () { touched = true })
    src.addEventListener('input', function () {
      if (touched) return
      dst.value = src.value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80)
    })
  }

  /* show password */
  document.querySelectorAll('[data-pw-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var input = btn.parentElement.querySelector('input')
      var show = input.type === 'password'
      input.type = show ? 'text' : 'password'
      btn.setAttribute('aria-label', show ? 'Sembunyikan password' : 'Tampilkan password')
    })
  })

  /* drop zone */
  var dz = document.querySelector('[data-dropzone]')
  if (dz) {
    var inp = dz.querySelector('input[type=file]')
    var txt = dz.querySelector('[data-dz-text]')
    ;['dragenter', 'dragover'].forEach(function (ev) { dz.addEventListener(ev, function () { dz.classList.add('is-over') }) })
    ;['dragleave', 'drop'].forEach(function (ev) { dz.addEventListener(ev, function () { dz.classList.remove('is-over') }) })
    inp.addEventListener('change', function () {
      var n = inp.files ? inp.files.length : 0
      txt.textContent = n ? n + ' foto dipilih — klik Upload' : 'atau seret foto ke sini'
    })
  }

  /* warn about unsaved changes */
  var dirty = false
  document.querySelectorAll('form[method=post]:not(.inline)').forEach(function (f) {
    f.addEventListener('input', function () { dirty = true })
    f.addEventListener('submit', function () { dirty = false })
  })
  window.addEventListener('beforeunload', function (e) { if (dirty) { e.preventDefault(); e.returnValue = '' } })
})()
