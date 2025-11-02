// Front-end: show confirmation modal and POST to /api/register
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registrationForm');
  const modal = document.getElementById('confirmModal');
  const confirmName = document.getElementById('confirmName');
  const confirmEmail = document.getElementById('confirmEmail');
  const confirmBtn = document.getElementById('confirmBtn');
  const cancelBtn = document.getElementById('cancelBtn');

  function openModal() { modal.setAttribute('aria-hidden', 'false'); }
  function closeModal() { modal.setAttribute('aria-hidden', 'true'); }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    confirmName.textContent = name;
    confirmEmail.textContent = email;
    openModal();
  });

  cancelBtn.addEventListener('click', () => {
    closeModal();
  });

  confirmBtn.addEventListener('click', async () => {
    const payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim()
    };

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert('Đăng ký thành công!');
        form.reset();
      } else {
        const data = await res.json();
        alert(data.error || 'Có lỗi xảy ra, vui lòng thử lại sau');
      }
    } catch (err) {
      console.error(err);
      alert('Có lỗi xảy ra, vui lòng thử lại sau');
    } finally {
      closeModal();
    }
  });
});
