type FormRowProps = {
  children: React.ReactNode;
};

export function FormRow({ children }: FormRowProps) {
  return <div className='form-row'>{children}</div>;
}
