import { Form as FormComponent } from './Form';
import { FormRow } from './FormRow';
import { FormInput } from './FormInput';
import { FormButton } from './FormButton';

export const Form = Object.assign(FormComponent, {
  Row: FormRow,
  Input: FormInput,
  Button: FormButton,
});
