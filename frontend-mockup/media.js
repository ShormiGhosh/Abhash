import { $, $$, copy, on, paragraph } from './core.js';

const disposers = new Set();
function disposeWith(root, dispose) { disposers.add({root,dispose}); }
export function releaseMedia(scope) {
  for (const entry of disposers) {
    if (!scope || scope === entry.root || scope.contains(entry.root)) {
      entry.dispose(); disposers.delete(entry);
    }
  }
}

// One recorder belongs to one visible view. Leaving that view releases it.
function recorderFor(root, receive, label = {en:'Record a sample',bn:'নমুনা রেকর্ড করুন'}) {
  let recorder, stream, timeout;
  const stop = () => {
    clearTimeout(timeout);
    if (recorder?.state === 'recording') recorder.stop();
    stream?.getTracks().forEach(track => track.stop());
  };
  disposeWith(root, () => { if (recorder) recorder.onstop = null; stop(); });
  return async button => {
    if (recorder?.state === 'recording') { stop(); return; }
    try {
      stream = await navigator.mediaDevices.getUserMedia({audio:true});
      if (!root.isConnected) { stream.getTracks().forEach(track => track.stop()); return; }
      recorder = new MediaRecorder(stream);
      const chunks = [];
      recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      recorder.onstop = () => {
        clearTimeout(timeout);
        stream.getTracks().forEach(track => track.stop());
        receive(new File(chunks, 'sample-recording.webm', {type:recorder.mimeType}));
        copy(button.querySelector('span') || button, label.en, label.bn);
      };
      recorder.start();
      copy(button.querySelector('span') || button, 'Stop recording', 'রেকর্ডিং বন্ধ করুন');
      timeout = setTimeout(stop, 60_000);
    } catch {
      stop();
      paragraph(root, 'Microphone unavailable. Choose an audio file instead.', 'মাইক্রোফোন পাওয়া যায়নি। অডিও ফাইল বেছে নিন।', 'helper-text');
    }
  };
}

export function audioPreview(root, next, back) {
  const section = $('[data-screening-stage="audio"]', root);
  const actions = $$('.form-actions button', section);
  let url;
  disposeWith(root, () => { if (url) URL.revokeObjectURL(url); });
  function receive(file) {
    if (!file.type.startsWith('audio/') || file.size > 10 * 1024 * 1024) {
      paragraph(section, 'Choose an audio file under 10 MB.', '১০ এমবির কম অডিও ফাইল বেছে নিন।', 'helper-text'); return;
    }
    if (url) URL.revokeObjectURL(url);
    url = URL.createObjectURL(file);
    let audio = $('audio', section);
    if (!audio) { audio = document.createElement('audio'); audio.controls = true; $('.form-actions', section).before(audio); }
    audio.src = url;
    audio.setAttribute('aria-label', 'Local audio preview');
    let button = $('.form-actions .button-primary', section);
    if (!button) { button = document.createElement('button'); button.type = 'button'; button.className = 'button button-primary'; $('.form-actions', section).append(button); button.addEventListener('click', () => next('previewed')); }
    copy(button, 'Continue with preview', 'নমুনা নিয়ে এগিয়ে যান');
  }
  const record = recorderFor(section, receive);
  $('.button-row button', section).addEventListener('click', event => record(event.currentTarget));
  $('input[type=file]', section).addEventListener('change', event => { const file = event.target.files[0]; if (file) receive(file); });
  actions[0].addEventListener('click', back);
  actions[1].addEventListener('click', () => next('skipped'));
}

export function chat(root) {
  const messages = $('.assistant-messages', root);
  const composer = $('.assistant-composer', root);
  const textarea = $('textarea', composer);
  const send = $('.assistant-send', composer);
  const tools = $$('.assistant-tool', composer);
  const fileInput = $('input[type=file]', composer);
  const attachments = new Map();
  const cleanup = () => { attachments.forEach(url => URL.revokeObjectURL(url)); attachments.clear(); $('.assistant-attachments', composer)?.remove(); };
  disposeWith(root, cleanup);
  function receive(file) {
    if (attachments.size >= 3 || file.size > 10 * 1024 * 1024 || !/^(image|audio)\//.test(file.type)) {
      paragraph(root, 'Choose up to three image or audio files, each under 10 MB.', '১০ এমবির কম সর্বোচ্চ তিনটি ছবি বা অডিও বেছে নিন।', 'assistant-notice'); return;
    }
    let list = $('.assistant-attachments', composer);
    if (!list) { list = document.createElement('div'); list.className = 'assistant-attachments'; composer.prepend(list); }
    const id = crypto.randomUUID(), url = URL.createObjectURL(file);
    attachments.set(id, url);
    const card = document.createElement('div'); card.className = 'assistant-attachment';
    const preview = document.createElement(file.type.startsWith('image/') ? 'img' : 'audio'); preview.src = url;
    if (preview.tagName === 'IMG') preview.alt = file.name; else preview.controls = true;
    const detail = document.createElement('div'), title = document.createElement('strong'), name = document.createElement('small');
    copy(title, file.type.startsWith('image/') ? 'Image' : 'Audio', file.type.startsWith('image/') ? 'ছবি' : 'অডিও'); name.textContent = file.name; detail.append(title, name);
    const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = '×'; remove.setAttribute('aria-label', `Remove ${file.name}`);
    remove.addEventListener('click', () => { URL.revokeObjectURL(url); attachments.delete(id); card.remove(); tools[0].disabled = false; if (!attachments.size) list.remove(); });
    card.append(preview, detail, remove); list.append(card); tools[0].disabled = attachments.size >= 3;
  }
  tools[0].addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => { [...fileInput.files].forEach(receive); fileInput.value = ''; });
  const record = recorderFor(root, receive, {en:'Voice',bn:'কণ্ঠ'});
  tools[1].addEventListener('click', () => record(tools[1]));
  textarea.addEventListener('input', () => { send.disabled = textarea.value.trim().length < 3; });
  function bubble(role, en, bn) {
    const article = document.createElement('article'); article.className = `assistant-message assistant-message-${role}`;
    const name = document.createElement('span'); name.className = 'assistant-message-name'; copy(name, role === 'user' ? 'You' : 'Assistant', role === 'user' ? 'আপনি' : 'সহায়ক');
    const text = document.createElement('p'); copy(text, en, bn); article.append(name, text); messages.append(article);
  }
  composer.addEventListener('submit', event => {
    event.preventDefault(); const question = textarea.value.trim(); if (question.length < 3) return;
    $('.assistant-welcome', messages)?.remove();
    bubble('user', question, question);
    bubble('assistant', 'This is a scripted prototype reply. Open Screening, choose a concern, and explore the care journey. No question or attachment is analyzed.', 'এটি প্রোটোটাইপের পূর্বনির্ধারিত উত্তর। স্ক্রিনিং পেজ থেকে একটি উদ্বেগ বেছে নিয়ে সেবার পথটি দেখুন। কোনো প্রশ্ন বা ফাইল বিশ্লেষণ করা হয় না।');
    textarea.value = ''; send.disabled = true; cleanup(); tools[0].disabled = false; messages.scrollTop = messages.scrollHeight;
  });
  on(root, '.assistant-controls button', 'click', () => { messages.replaceChildren(); cleanup(); tools[0].disabled = false; });
}

export function scanner(root, found) {
  const card = $('.verify-scanner-card', root), button = $('.verify-scan-actions button', card), input = $('input[type=file]', card), video = $('video', card);
  let detector, stream, frame, active = false;
  function notice() { paragraph(card, 'QR scanning is unavailable in this browser. Enter the referral ID in the form.', 'এই ব্রাউজারে কিউআর স্ক্যান করা যাচ্ছে না। ফর্মে রেফারেল আইডি লিখুন।', 'verify-warning'); }
  function stop() {
    active = false; clearTimeout(frame); stream?.getTracks().forEach(track => track.stop()); video.srcObject = null;
    $('.verify-camera', card).classList.remove('verify-camera-live');
    $('.verify-camera-placeholder', card).hidden = false;
    copy($('[data-en]', button) || button, 'Scan with camera', 'ক্যামেরা দিয়ে স্ক্যান');
  }
  disposeWith(root, stop);
  async function detect(source) {
    const results = await detector.detect(source);
    if (results.length) { stop(); found(results[0].rawValue); return true; }
    return false;
  }
  button.addEventListener('click', async () => {
    if (active) { stop(); return; }
    if (!('BarcodeDetector' in window)) { notice(); return; }
    try {
      detector = new window.BarcodeDetector({formats:['qr_code']});
      stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});
      if (!root.isConnected) { stop(); return; }
      video.srcObject = stream; await video.play(); active = true;
      $('.verify-camera', card).classList.add('verify-camera-live'); $('.verify-camera-placeholder', card).hidden = true;
      copy($('[data-en]', button) || button, 'Stop camera', 'ক্যামেরা বন্ধ করুন');
      const scan = async () => { if (!active) return; try { if (await detect(video)) return; } catch { /* Wait for another frame. */ } frame = setTimeout(scan, 250); };
      scan();
    } catch { stop(); notice(); }
  });
  input.addEventListener('change', async () => {
    if (!input.files[0]) return;
    if (!('BarcodeDetector' in window)) { notice(); return; }
    let bitmap;
    try {
      detector ||= new window.BarcodeDetector({formats:['qr_code']}); bitmap = await createImageBitmap(input.files[0]);
      if (!await detect(bitmap)) notice();
    } catch { notice(); } finally { bitmap?.close(); input.value = ''; }
  });
}
