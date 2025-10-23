export default function initDropdowns(triggerType = 'click') {
  document.querySelectorAll('.dropDownContainer').forEach(dropdown => {
    const trigger = dropdown.querySelector('.dropDownTrigger');
    const menu = dropdown.querySelector('.dropDownMenu');

    if (triggerType === 'click') {
      trigger.addEventListener('click', () => {
        menu.classList.toggle('visible');
      });
    } else if (triggerType === 'hover') {
      dropdown.addEventListener('mouseenter', () => {
        menu.classList.add('visible');
      });
      dropdown.addEventListener('mouseleave', () => {
        menu.classList.remove('visible');
      });
    }
  });
}
