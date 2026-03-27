function Button({ children, className = "" }) {
  const baseStyles =
    "transition-all duration-200 active:scale-95 cursor-pointer ";

  return <button className={`${baseStyles} ${className}`}>{children}</button>;
}
export default Button;
