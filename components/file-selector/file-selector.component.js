import { Button } from '../button/button.component.js';
import { FormField } from '../form-field/form-field.component.js';
import { Icon } from '../icon/icon.component.js';

const uploadIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M12 3C12.2652 3 12.5196 3.10536 12.7071 3.29289L16.7071 7.29289C17.0976 7.68342 17.0976 8.31658 16.7071 8.70711C16.3166 9.09763 15.6834 9.09763 15.2929 8.70711L13 6.41421V15C13 15.5523 12.5523 16 12 16C11.4477 16 11 15.5523 11 15V6.41421L8.70711 8.70711C8.31658 9.09763 7.68342 9.09763 7.29289 8.70711C6.90237 8.31658 6.90237 7.68342 7.29289 7.29289L11.2929 3.29289C11.4804 3.10536 11.7348 3 12 3ZM5 14C5.55228 14 6 14.4477 6 15V18C6 18.5523 6.44772 19 7 19H17C17.5523 19 18 18.5523 18 18V15C18 14.4477 18.4477 14 19 14C19.5523 14 20 14.4477 20 15V18C20 19.6569 18.6569 21 17 21H7C5.34315 21 4 19.6569 4 18V15C4 14.4477 4.44772 14 5 14Z"/>
</svg>`;

const replaceIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M4.92893 4.92893C6.73638 3.12148 9.2386 2.125 12 2.125C15.7279 2.125 18.9293 4.25734 20.2758 7.5H17.5C16.9477 7.5 16.5 7.94772 16.5 8.5C16.5 9.05228 16.9477 9.5 17.5 9.5H22C22.5523 9.5 23 9.05228 23 8.5V4C23 3.44772 22.5523 3 22 3C21.4477 3 21 3.44772 21 4V5.81279C19.2467 2.57556 15.8806 0.375 12 0.375C8.74674 0.375 5.80744 1.54652 3.68629 3.51472C1.56515 5.48292 0.25 8.27593 0.25 11.375C0.25 11.9273 0.697715 12.375 1.25 12.375C1.80228 12.375 2.25 11.9273 2.25 11.375C2.25 8.7386 3.3201 6.53776 4.92893 4.92893ZM22.75 11.625C22.75 11.0727 22.3023 10.625 21.75 10.625C21.1977 10.625 20.75 11.0727 20.75 11.625C20.75 14.2614 19.6799 16.4622 18.0711 18.0711C16.2636 19.8785 13.7614 20.875 11 20.875C7.27208 20.875 4.07074 18.7427 2.72418 15.5H5.5C6.05228 15.5 6.5 15.0523 6.5 14.5C6.5 13.9477 6.05228 13.5 5.5 13.5H1C0.447715 13.5 0 13.9477 0 14.5V19C0 19.5523 0.447715 20 1 20C1.55228 20 2 19.5523 2 19V17.1872C3.75329 20.4244 7.1194 22.625 11 22.625C14.2533 22.625 17.1926 21.4535 19.3137 19.4853C21.4349 17.5171 22.75 14.7241 22.75 11.625Z"/>
</svg>`;

const closeIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M5.29289 5.29289C5.68342 4.90237 6.31658 4.90237 6.70711 5.29289L12 10.5858L17.2929 5.29289C17.6834 4.90237 18.3166 4.90237 18.7071 5.29289C19.0976 5.68342 19.0976 6.31658 18.7071 6.70711L13.4142 12L18.7071 17.2929C19.0976 17.6834 19.0976 18.3166 18.7071 18.7071C18.3166 19.0976 17.6834 19.0976 17.2929 18.7071L12 13.4142L6.70711 18.7071C6.31658 19.0976 5.68342 19.0976 5.29289 18.7071C4.90237 18.3166 4.90237 17.6834 5.29289 17.2929L10.5858 12L5.29289 6.70711C4.90237 6.31658 4.90237 5.68342 5.29289 5.29289Z"/>
</svg>`;

const errorIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
  <path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2ZM0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10ZM10 5C10.5523 5 11 5.44772 11 6V10C11 10.5523 10.5523 11 10 11C9.44771 11 9 10.5523 9 10V6C9 5.44772 9.44771 5 10 5ZM9 14C9 13.4477 9.44771 13 10 13H10.01C10.5623 13 11.01 13.4477 11.01 14C11.01 14.5523 10.5623 15 10.01 15H10C9.44771 15 9 14.5523 9 14Z"/>
</svg>`;

const loadingIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path fill="currentColor" d="M12 2C12.5523 2 13 2.44772 13 3V6C13 6.55228 12.5523 7 12 7C11.4477 7 11 6.55228 11 6V3C11 2.44772 11.4477 2 12 2Z" opacity="1"/>
  <path fill="currentColor" d="M12 17C12.5523 17 13 17.4477 13 18V21C13 21.5523 12.5523 22 12 22C11.4477 22 11 21.5523 11 21V18C11 17.4477 11.4477 17 12 17Z" opacity="0.3"/>
  <path fill="currentColor" d="M4.92893 4.92893C5.31946 4.53841 5.95262 4.53841 6.34315 4.92893L8.46447 7.05025C8.85499 7.44078 8.85499 8.07394 8.46447 8.46447C8.07394 8.85499 7.44078 8.85499 7.05025 8.46447L4.92893 6.34315C4.53841 5.95262 4.53841 5.31946 4.92893 4.92893Z" opacity="0.85"/>
  <path fill="currentColor" d="M15.5355 15.5355C15.9261 15.145 16.5592 15.145 16.9497 15.5355L19.0711 17.6569C19.4616 18.0474 19.4616 18.6805 19.0711 19.0711C18.6805 19.4616 18.0474 19.4616 17.6569 19.0711L15.5355 16.9497C15.145 16.5592 15.145 15.9261 15.5355 15.5355Z" opacity="0.25"/>
  <path fill="currentColor" d="M2 12C2 11.4477 2.44772 11 3 11H6C6.55228 11 7 11.4477 7 12C7 12.5523 6.55228 13 6 13H3C2.44772 13 2 12.5523 2 12Z" opacity="0.7"/>
  <path fill="currentColor" d="M17 12C17 11.4477 17.4477 11 18 11H21C21.5523 11 22 11.4477 22 12C22 12.5523 21.5523 13 21 13H18C17.4477 13 17 12.5523 17 12Z" opacity="0.4"/>
  <path fill="currentColor" d="M4.92893 19.0711C4.53841 18.6805 4.53841 18.0474 4.92893 17.6569L7.05025 15.5355C7.44078 15.145 8.07394 15.145 8.46447 15.5355C8.85499 15.9261 8.85499 16.5592 8.46447 16.9497L6.34315 19.0711C5.95262 19.4616 5.31946 19.4616 4.92893 19.0711Z" opacity="0.55"/>
  <path fill="currentColor" d="M15.5355 8.46447C15.145 8.07394 15.145 7.44078 15.5355 7.05025L17.6569 4.92893C18.0474 4.53841 18.6805 4.53841 19.0711 4.92893C19.4616 5.31946 19.4616 5.95262 19.0711 6.34315L16.9497 8.46447C16.5592 8.85499 15.9261 8.85499 15.5355 8.46447Z" opacity="0.15"/>
</svg>`;

const defaultFieldErrorIcon = errorIcon;

function resolveButtonLabel({ buttonLabel, files, multiple, labels }) {
  if (buttonLabel) {
    return buttonLabel;
  }

  if (!files?.length) {
    return labels.choose;
  }

  if (multiple) {
    return labels.add;
  }

  return labels.replace;
}

function resolveButtonIcon({ files, multiple, icon }) {
  if (icon) {
    return icon;
  }

  if (files?.length && !multiple) {
    return replaceIcon;
  }

  return uploadIcon;
}

function createFileInput({ id, accept, multiple, disabled, name }) {
  const input = document.createElement('input');

  input.classList.add('dictu-file-selector__input');
  input.type = 'file';
  input.id = id;

  if (name) {
    input.name = name;
  }

  if (accept) {
    input.accept = accept;
  }

  if (multiple) {
    input.multiple = true;
  }

  if (disabled) {
    input.disabled = true;
  }

  return input;
}

function createRemoveButton({ label, onRemove, file }) {
  const button = document.createElement('button');

  button.type = 'button';
  button.classList.add('dictu-selected-file__remove-button', 'dictu-focus-ring');
  button.setAttribute('aria-label', label);

  if (onRemove) {
    button.addEventListener('click', event => {
      event.preventDefault();
      onRemove(file);
    });
  }

  button.appendChild(
    Icon({
      icon: closeIcon,
      classNames: ['dictu-selected-file__icon'],
    })
  );

  return button;
}

function createSelectedFile(file, { removeLabel, onRemove }) {
  const item = document.createElement('div');
  const header = document.createElement('div');
  const name = document.createElement('span');
  const actions = document.createElement('div');
  const status = file.status ?? 'default';

  item.classList.add('dictu-selected-file');
  header.classList.add('dictu-selected-file__header');
  name.classList.add('dictu-selected-file__name');
  actions.classList.add('dictu-selected-file__actions');
  name.textContent = file.name ?? '';

  header.append(name, actions);
  item.append(header);

  if (status === 'error') {
    item.classList.add('dictu-selected-file--error');
    actions.appendChild(
      Icon({
        icon: file.errorIcon ?? errorIcon,
        classNames: ['dictu-selected-file__icon', 'dictu-selected-file__icon--error'],
      })
    );
  }

  if (status === 'loading') {
    actions.appendChild(
      Icon({
        icon: loadingIcon,
        label: file.loadingLabel ?? 'Bezig met laden',
        classNames: ['dictu-selected-file__icon', 'dictu-selected-file__icon--loading'],
      })
    );
  } else {
    actions.appendChild(
      createRemoveButton({
        label: file.removeLabel ?? removeLabel,
        onRemove,
        file,
      })
    );
  }

  if (status === 'error' && (file.errorMessage || file.errorDescription)) {
    const body = document.createElement('div');
    body.classList.add('dictu-selected-file__body');

    if (file.errorMessage) {
      const message = document.createElement('p');
      message.classList.add('dictu-selected-file__message');
      message.textContent = file.errorMessage;
      body.appendChild(message);
    }

    if (file.errorDescription) {
      const description = document.createElement('p');
      description.classList.add('dictu-selected-file__description');
      description.textContent = file.errorDescription;
      body.appendChild(description);
    }

    item.appendChild(body);
  }

  return item;
}

export function FileSelector({
  id,
  name,
  accept,
  multiple = false,
  disabled = false,
  files = [],
  buttonLabel,
  buttonIcon,
  labels = {
    choose: 'Kies bestand',
    replace: 'Vervang bestand',
    add: 'Nog een bestand',
  },
  removeLabel = 'Verwijder bestand',
  onChange,
  onRemove,
  labelText,
  required,
  requiredText,
  labelVariant,
  descriptionText,
  error,
  errorText,
  errorIcon = defaultFieldErrorIcon,
} = {}) {
  const control = document.createElement('div');
  const input = createFileInput({ id, accept, multiple, disabled, name });
  const resolvedLabel = resolveButtonLabel({ buttonLabel, files, multiple, labels });
  const resolvedIcon = resolveButtonIcon({ files, multiple, icon: buttonIcon });
  const button = Button({
    label: resolvedLabel,
    variant: 'primary-action',
    icon: resolvedIcon,
    iconPosition: 'before',
    disabled,
  });

  control.classList.add('dictu-file-selector');
  button.type = 'button';
  button.setAttribute('aria-controls', id);

  button.addEventListener('click', event => {
    event.preventDefault();
    input.click();
  });

  if (onChange) {
    input.addEventListener('change', event => {
      onChange(event);
    });
  }

  control.append(input, button);

  if (files.length > 0) {
    const list = document.createElement('div');
    list.classList.add('dictu-file-selector__files');

    files.forEach(file => {
      list.appendChild(createSelectedFile(file, { removeLabel, onRemove }));
    });

    control.appendChild(list);
  }

  return FormField({
    id,
    content: control,
    labelText,
    required,
    requiredText,
    labelVariant,
    descriptionText,
    error,
    errorText,
    errorIcon,
  });
}
