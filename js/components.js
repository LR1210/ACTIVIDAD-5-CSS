/* =====================
   MODAL
===================== */
function openModal() {
  document.querySelector('.modal').classList.add('modal--active');
}

function closeModal() {
  document.querySelector('.modal').classList.remove('modal--active');
}

/* =====================
   TABS
===================== */
function openTab(index) {
  const buttons = document.querySelectorAll('.tabs__button');
  const contents = document.querySelectorAll('.tabs__content');

  buttons.forEach(btn => btn.classList.remove('tabs__button--active'));
  contents.forEach(ct => ct.classList.remove('tabs__content--active'));

  buttons[index].classList.add('tabs__button--active');
  contents[index].classList.add('tabs__content--active');
}

/* =====================
   ACCORDION
===================== */
function toggleAccordion(index) {
  const contents = document.querySelectorAll('.accordion__content');
  contents[index].classList.toggle('accordion__content--active');
}
