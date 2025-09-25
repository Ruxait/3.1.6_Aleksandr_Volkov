import {createContext, useContext} from 'react'

type FormProps = {
  children: React.ReactNode;
  setFormData: React.Dispatch<React.SetStateAction<Record<string, string>>>;
};

type FormContextType = {
  setFormData: React.Dispatch<React.SetStateAction<Record<string, string>>>;
};

const FormContext = createContext<FormContextType | null>(null);

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContext должен вызываться внутри <Form>");
  }
  return context;
};

export function Form({children, setFormData}: FormProps) {

  return (
    <FormContext.Provider value={{ setFormData }}>
      {children}
    </FormContext.Provider>
  );
}