import { useFormContext } from './Form';

type FormInputProps = {
  id: string;
  placeholder: string;
};

export function FormInput({ id, placeholder }: FormInputProps) {
  const { setFormData } = useFormContext();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [id]: e.target.value,
    }));
  };

  return <input className='form-input' id={id} placeholder={placeholder} onChange={handleChange} />;
}
