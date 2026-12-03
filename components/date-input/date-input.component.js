import { Icon } from '../icon/icon.component.js';

const calendarIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M8 2C8.55228 2 9 2.44772 9 3V4H15V3C15 2.44772 15.4477 2 16 2C16.5523 2 17 2.44772 17 3V4H19C20.6569 4 22 5.34315 22 7V19C22 20.6569 20.6569 22 19 22H5C3.34315 22 2 20.6569 2 19V7C2 5.34315 3.34315 4 5 4H7V3C7 2.44772 7.44772 2 8 2ZM4 10V19C4 19.5523 4.44772 20 5 20H19C19.5523 20 20 19.5523 20 19V10H4ZM20 8H4V7C4 6.44772 4.44772 6 5 6H19C19.5523 6 20 6.44772 20 7V8Z"/>
</svg>`;

export function DateInput({ id, name, value, required, error, classNames = [] }) {
  const classes = ['dictu-date-input', ...classNames];
  const field = document.createElement('span');
  const control = document.createElement('input');

  field.classList.add(...classes);

  control.type = 'date';
  control.classList.add('dictu-date-input__control');

  if (id) {
    control.id = id;
  }

  if (name) {
    control.name = name;
  }

  if (value) {
    control.value = value;
  }

  if (required) {
    control.required = true;
    control.ariaRequired = true;
  }

  if (error) {
    field.classList.add('dictu-date-input--error');
    control.ariaInvalid = true;
  }

  const controlWrap = document.createElement('span');
  controlWrap.classList.add('dictu-date-input__control-wrap');
  controlWrap.append(control);

  field.addEventListener('click', () => {
    if (typeof control.showPicker === 'function') {
      try {
        control.showPicker();
      } catch {
        // showPicker can reject when the browser blocks the call
      }
    }
  });

  field.append(controlWrap, Icon({ icon: calendarIcon, classNames: ['dictu-date-input__icon'] }));

  return field;
}
