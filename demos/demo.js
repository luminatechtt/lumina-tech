/* Shared by the demos. Shows the order message a real shop would receive on WhatsApp.
   Nothing is sent. On a live site, replace this with a link to https://wa.me/<number>?text=... */
function showMessage(title, text) {
  let box = document.querySelector('dialog.msg');
  if (!box) {
    box = document.createElement('dialog');
    box.className = 'msg';
    box.innerHTML = '<h2></h2><p>On a live site this opens in WhatsApp, ready to send. This demo sends nothing.</p><pre></pre><div><button type="button">Copy message</button><button type="button">Close</button></div>';
    document.body.append(box);
    const [copy, close] = box.querySelectorAll('button');
    copy.onclick = async () => {
      try { await navigator.clipboard.writeText(box.querySelector('pre').textContent); copy.textContent = 'Copied'; }
      catch { copy.textContent = 'Select the text to copy'; }
    };
    close.onclick = () => box.close();
  }
  box.querySelector('h2').textContent = title;
  box.querySelector('pre').textContent = text; // textContent keeps typed input from running as code
  box.querySelector('button').textContent = 'Copy message';
  box.showModal();
}
const money = n => 'TT$' + n.toLocaleString('en-US');
