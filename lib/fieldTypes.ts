export type FieldType = | 'text' | 'textarea' | 'email' | 'phone' | 'dropdown' | 'radio' | 'checkbox' |  'date'

export interface ValidationRules {
    minLength?: number,
    maxLength?: number,
    min?: number,
    max?: number,
    pattern?: string
}

export interface FieldOption {
    id: number,
    field_id: number,
    label: string,
    name: string | undefined,
    order_index: number
}

export interface Field {
    id: number,
    form_id: number,
    type: FieldType,
    name: string | null,
    topic: string | null,
    label: string,
    placeholder: string | null,
    required: boolean,
    order_index: number,
    validation_rules: ValidationRules | null,
    options?: FieldOption[]
}

export interface NewField {
    type: FieldType,
    topic: string | null,
    name: string | null,
    label: string,
    placeholder: string | null,
    required: boolean,
    order_index: number,
    validation_rules: ValidationRules | null,
    options?: FieldOption[]
}

export interface FieldInputProps {
  field: Field,
  value?: string
  onChange?: (fieldId: number, value: string) => void
}

export interface FieldUpdateProps {
  fieldId: number,
  update: Partial<Pick<Field, 'label' | 'topic' | 'name' | 'placeholder' | 'required'>>
}

export interface OptionsUpdateProps {
  fieldId: number,
  optionId: number,
  update: Partial<Pick<FieldOption, 'label' | 'name'>>
}

interface FieldTypeConfig {
    label: string,
    icon: string,
    defaultLabel: string,
    hasPlaceholder: boolean,
    hasOptions: boolean,
    defaultValidation: ValidationRules
}

export const FIELD_TYPE_CONFIG: Record<FieldType, FieldTypeConfig> = {
  'text': {
    label: 'Short Text',
    icon: 'Type',
    defaultLabel: 'New text field',
    hasPlaceholder: true,
    hasOptions: false,
    defaultValidation: {},
  },

  'textarea': {
    label: 'Long Text',
    icon: 'AlignLeft',
    defaultLabel: 'New textarea field',
    hasPlaceholder: true,
    hasOptions: false,
    defaultValidation: {},
  },

  'email': {
    label: 'Email',
    icon: 'Mail',
    defaultLabel: 'New email field',
    hasPlaceholder: true,
    hasOptions: false,
    defaultValidation: {
      pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
    },
  },

  'phone': {
    label: 'Phone Number',
    icon: 'Phone',
    defaultLabel: 'New phone field',
    hasPlaceholder: true,
    hasOptions: false,
    defaultValidation: {
      pattern: '^\\d{7,15}$',
    },
  },

  'dropdown': {
    label: 'Dropdown',
    icon: 'ChevronDown',
    defaultLabel: 'New dropdown field',
    hasPlaceholder: false,
    hasOptions: true,
    defaultValidation: {},
  },

  'radio': {
    label: 'Radio Group',
    icon: 'CircleDot',
    defaultLabel: 'New radio field',
    hasPlaceholder: false,
    hasOptions: true,
    defaultValidation: {},
  },

  'checkbox': {
    label: 'Checkbox',
    icon: 'CircleCheckBig',
    defaultLabel: 'New checkbox field',
    hasPlaceholder: false,
    hasOptions: true,
    defaultValidation: {},
  },

  'date': {
    label: 'Date',
    icon: 'Calendar',
    defaultLabel: 'New date field',
    hasPlaceholder: false,
    hasOptions: false,
    defaultValidation: {},
  },
};

export const FIELD_TYPES: FieldType[] = [
    'text', 'textarea', 'email', 'phone', 'dropdown', 'radio', 'checkbox', 'date'
]

