import "./button.css";

const sizeClassses = {
  sm: "btn-sm",
  md: "btn-md",
  lg: "btn-lg",
};

const variantClassses = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  warning: "btn-warning",
};

const Button = ({
  title,
  type = "button",
  size = "sm",
  variant = "primary",
  onClick,
}) => {
  return (
    <button
      type={type}
      className={`btn ${sizeClassses[size]} ${variantClassses[variant]}`}
      onClick={onClick}
    >
      {title}
    </button>
  );
};

export default Button;
