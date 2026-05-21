function Button({ label, variant = 'primary', size = 'md', disabled = false }) {
  const sizeStyles = {
    sm: { fontSize: '12px', padding: '6px 10px' },
    md: { fontSize: '14px', padding: '8px 15px' },
    lg: { fontSize: '16px', padding: '12px 30px' },
  };

  const variantStyles = {
    primary: { backgroundColor: 'blue', color: 'white' },
    secondary: { backgroundColor: 'gray', color: 'white' },
    danger: { backgroundColor: 'red', color: 'white' },
  };

  const buttonStyle = {
    ...sizeStyles[size],
    ...variantStyles[variant],
  };

  return (
    <div>
      <br />
      <button className={`btn btn-${variant}`} disabled={disabled} style={buttonStyle}>
        {label}
      </button>
    </div>
  );
}

export default Button;