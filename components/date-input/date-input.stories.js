import './dist/index.css';
import { DateInput } from './date-input.component';

export default {
  args: {
    error: false,
    required: false,
  },
  argTypes: {
    id: {
      control: 'text',
      description: 'De id van de date input',
    },
    name: {
      control: 'text',
      description: 'De name van de date input',
    },
    value: {
      control: 'text',
      description: 'De geselecteerde datum in JJJJ-MM-DD formaat',
    },
    required: {
      control: 'boolean',
      description: 'Of de date input verplicht is',
    },
    error: {
      control: 'boolean',
      description: 'Of de date input een error heeft',
    },
  },
  component: DateInput,
  title: 'Componenten/Form elements/Date Input',
};

export const Default = {
  args: {
    id: 'date-input-default',
  },
};

export const Hover = {
  args: {
    id: 'date-input-hover',
    classNames: ['dictu-date-input--hover'],
  },
};

export const Active = {
  args: {
    id: 'date-input-active',
    classNames: ['dictu-date-input--active'],
  },
};

export const Focus = {
  args: {
    id: 'date-input-focus',
    classNames: ['dictu-date-input--focus'],
  },
};

export const Error = {
  args: {
    id: 'date-input-error',
    error: true,
  },
};
