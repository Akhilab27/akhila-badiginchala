function showTab(id, element) {
  document.querySelectorAll('.tab-section').forEach(sec => {
    sec.classList.remove('active');
  });

  document.querySelectorAll('.tab-link').forEach(tab => {
    tab.classList.remove('active');
  });

  document.getElementById(id).classList.add('active');
  element.classList.add('active');
}
