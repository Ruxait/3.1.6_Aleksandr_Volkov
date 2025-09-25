type FormButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function FormButton({ children, ...props }: FormButtonProps) {
  return <button className='form-button' {...props}>{children}</button>;
}
