// Dialog submit handling: distinguish Save from Cancel and surface API errors inside the open dialog.
window.openModal = function (title, html, save) {
  const modal = document.querySelector('#modal');
  const form = document.querySelector('#modalForm');
  const body = document.querySelector('#modalBody');
  document.querySelector('#modalTitle').textContent = title;
  body.innerHTML = html;
  modal.showModal();
  form.onsubmit = async event => {
    if (event.submitter && event.submitter.value === 'cancel') {
      event.preventDefault();
      modal.close();
      return;
    }
    event.preventDefault();
    const button = document.querySelector('#saveBtn');
    button.disabled = true;
    button.textContent = 'Saving…';
    try {
      await save();
      modal.close();
      await load();
      msg('Saved successfully.', true);
    } catch (error) {
      let notice = document.querySelector('#formError');
      if (!notice) {
        notice = document.createElement('div');
        notice.id = 'formError';
        notice.className = 'notice';
        body.prepend(notice);
      }
      notice.textContent = error.message || 'Could not save. Check the entered values and try again.';
    } finally {
      button.disabled = false;
      button.textContent = 'Save changes';
    }
  };
};
