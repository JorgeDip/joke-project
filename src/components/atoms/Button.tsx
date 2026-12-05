import "./Button.css";

interface ButtonProps {
	children: React.ReactNode;
	onClick?: () => void;
	variant?: "primary" | "secondary";
	disabled?: boolean;
}

function Button({ children, onClick, variant = "primary", disabled }: ButtonProps) {
	return (
		<button className={`button button-${variant}`} onClick={onClick} disabled={disabled}>
			{children}
		</button>
	);
}

export default Button;
