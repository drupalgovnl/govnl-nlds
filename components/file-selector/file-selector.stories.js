import '@dictu/button/dist/index.css';
import '@dictu/form-field/dist/index.css';
import '@dictu/icon/dist/index.css';
import '@dictu/label/dist/index.css';
import '@dictu/utility-focus-ring/dist/index.css';
import './dist/index.css';
import { FileSelector } from './file-selector.component';

const fieldErrorIcon =
  '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2ZM0 10C0 4.47715 4.47715 0 10 0C15.5228 0 20 4.47715 20 10C20 15.5228 15.5228 20 10 20C4.47715 20 0 15.5228 0 10ZM10 5C10.5523 5 11 5.44772 11 6V10C11 10.5523 10.5523 11 10 11C9.44771 11 9 10.5523 9 10V6C9 5.44772 9.44771 5 10 5ZM9 14C9 13.4477 9.44771 13 10 13H10.01C10.5623 13 11.01 13.4477 11.01 14C11.01 14.5523 10.5623 15 10.01 15H10C9.44771 15 9 14.5523 9 14Z" /></svg>';

export default {
  args: {
    id: 'file-selector',
    labelText: 'Text',
    required: true,
    requiredText: '(verplicht)',
    labelVariant: 'default',
    descriptionText: 'Description',
    error: false,
    errorText: 'Dit is een foutmelding',
    errorIcon: fieldErrorIcon,
    multiple: false,
    files: [],
  },
  argTypes: {
    id: {
      control: 'text',
      description: 'De id van het bestandsinvoerveld',
    },
    labelText: {
      control: 'text',
      description: 'De labeltekst van het formulierveld',
    },
    required: {
      control: 'boolean',
      description: 'Of het veld verplicht is',
    },
    requiredText: {
      control: 'text',
      description: 'Tekst die aangeeft dat het veld verplicht is',
    },
    labelVariant: {
      control: 'radio',
      options: ['default', 'strong'],
      description: 'Variant van het label',
    },
    descriptionText: {
      control: 'text',
      description: 'Beschrijving onder het label',
    },
    error: {
      control: 'boolean',
      description: 'Of het formulierveld een foutmelding toont',
    },
    errorText: {
      control: 'text',
      description: 'De foutmelding op formulierveldniveau',
    },
    multiple: {
      control: 'boolean',
      description: 'Of meerdere bestanden geselecteerd mogen worden',
    },
    buttonLabel: {
      control: 'text',
      description: 'Optionele vaste tekst voor de knop',
    },
    files: {
      control: 'object',
      description:
        'Weergave van geselecteerde bestanden. Een item heeft name, optioneel status (default, loading, error), errorMessage, errorDescription en removeLabel.',
    },
  },
  component: FileSelector,
  title: 'Componenten/Form elements/File selector',
};

export const Default = {
  args: {
    id: 'file-selector-default',
  },
};

export const FieldError = {
  args: {
    id: 'file-selector-field-error',
    error: true,
  },
};

export const SingleFile = {
  args: {
    id: 'file-selector-single',
    files: [{ name: 'file-name.jpg' }],
  },
};

export const MultipleFiles = {
  args: {
    id: 'file-selector-multiple',
    multiple: true,
    files: [{ name: 'file-name.jpg' }, { name: 'file-name-2.pdf' }, { name: 'file-name-3.docx' }],
  },
};

export const Loading = {
  args: {
    id: 'file-selector-loading',
    files: [{ name: 'file-name.jpg', status: 'loading' }],
  },
};

export const FileError = {
  args: {
    id: 'file-selector-file-error',
    files: [
      {
        name: 'file-name.jpg',
        status: 'error',
        errorMessage: 'Bestand overschrijdt de groottelimiet.',
        errorDescription: 'Upload een bestand met een maximale grootte van 5 MB.',
      },
    ],
  },
};
