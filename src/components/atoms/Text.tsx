import "./Text.css";

interface TextProps {
	children: React.ReactNode;
	variant?: "joke" | "delivery";
}

function Text({ children, variant = "joke" }: TextProps) {
	return <p className={`text ${variant}`}>{children}</p>;
}

export default Text;
