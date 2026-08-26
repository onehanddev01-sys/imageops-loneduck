(function (root) {
  'use strict';

  var FREE_MAX_BYTES = 5 * 1024 * 1024;
  var FREE_BATCH_LIMIT = 3;

  function isPro() {
    return localStorage.getItem('imageops_plan') === 'pro'
      || localStorage.getItem('imageops_demo_user') === 'onehanddev01@gmail.com';
  }

  function showUpgradeModal(message) {
    var existing = document.getElementById('imageops-upgrade-modal');
    if (existing) existing.remove();
    var modal = document.createElement('div');
    modal.id = 'imageops-upgrade-modal';
    modal.innerHTML = '<div class="imageops-upgrade-backdrop"></div><div class="imageops-upgrade-dialog" role="dialog" aria-modal="true" aria-labelledby="imageops-upgrade-title"><button class="imageops-upgrade-close" type="button" aria-label="Close">&times;</button><span class="imageops-upgrade-kicker">IMAGEOPS PRO</span><h2 id="imageops-upgrade-title">More room for your workflow.</h2><p>' + (message || 'Upgrade to process larger files and unlimited batches.') + '</p><a class="imageops-upgrade-button" href="landing.html#pricing">Get Pro <span>→</span></a></div>';
    document.body.appendChild(modal);
    function close() { modal.remove(); }
    modal.querySelector('.imageops-upgrade-backdrop').addEventListener('click', close);
    modal.querySelector('.imageops-upgrade-close').addEventListener('click', close);
  }

  function checkFileSize(file) {
    if (!file || isPro() || file.size <= FREE_MAX_BYTES) return true;
    showUpgradeModal('Free workspaces support files up to 5 MB. Pro removes the file size limit.');
    return false;
  }

  function checkBatchLimit(count) {
    if (isPro() || count <= FREE_BATCH_LIMIT) return true;
    showUpgradeModal('Free workspaces support batches of up to 3 files. Pro includes unlimited batch conversion.');
    return false;
  }

  function validateFiles(files, currentCount) {
    var incoming = Array.prototype.slice.call(files || []);
    var valid = incoming.every(checkFileSize);
    if (valid && currentCount !== undefined) valid = checkBatchLimit(currentCount + incoming.length);
    return valid;
  }

  function guardInputs() {
    Array.prototype.forEach.call(document.querySelectorAll('input[type="file"]'), function (input) {
      input.addEventListener('change', function (event) {
        var files = Array.prototype.slice.call(event.target.files || []);
        var valid = validateFiles(files, input.multiple ? 0 : undefined);
        if (!valid) {
          event.stopImmediatePropagation();
          input.value = '';
        }
      }, true);
    });
  }

  var styles = document.createElement('style');
  styles.textContent = '#imageops-upgrade-modal{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:24px}.imageops-upgrade-backdrop{position:absolute;inset:0;background:rgba(19,27,46,.55)}.imageops-upgrade-dialog{position:relative;width:min(420px,100%);padding:32px;background:#fff;color:#131b2e;border:1px solid #c3c6d7;box-shadow:12px 12px 0 #9db6e8}.imageops-upgrade-dialog h2{font:700 28px/1.15 Inter,sans-serif;letter-spacing:-.04em;margin:12px 0}.imageops-upgrade-dialog p{font:14px/1.6 Inter,sans-serif;color:#596176;margin:0 0 24px}.imageops-upgrade-kicker{font:600 11px JetBrains Mono,monospace;letter-spacing:.12em;color:#004ac6}.imageops-upgrade-close{position:absolute;right:12px;top:10px;border:0;background:transparent;font-size:24px;color:#596176}.imageops-upgrade-button{display:flex;justify-content:space-between;align-items:center;padding:13px 16px;background:#004ac6;color:white;border-radius:4px;font:600 14px Inter,sans-serif}';
  document.head.appendChild(styles);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', guardInputs); else guardInputs();

  root.checkFileSize = checkFileSize;
  root.checkBatchLimit = checkBatchLimit;
  root.validateImageFiles = validateFiles;
  root.isImageOpsPro = isPro;
  root.showUpgradeModal = showUpgradeModal;
})(window);
