
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const FloatingButton = ({
  icon,
  label,
  to,
  backgroundColor = "#f49fc1",
  hoverColor = "#e88aaf",
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(to);
  };

  return (
    <Button
      className="custom-button floating-button d-flex align-items-center gap-2"
      onClick={handleClick}
      aria-label={label}
      title={label}
      style={{
        "--button-bg": backgroundColor,
        "--button-hover": hoverColor,
      }}
    >
      <span className="icon" aria-hidden="true">
        {icon}
      </span>

      <span className="label">
        {label}
      </span>
    </Button>
  );
};

export default FloatingButton;
