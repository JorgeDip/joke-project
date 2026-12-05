import "./PageTemplate.css";

interface PageTemplateProps {
	title?: string;
	children: React.ReactNode;
}

function PageTemplate({ title = "LOL Generator", children }: PageTemplateProps) {
	return (
		<main>
			<h1>{title}</h1>
			{children}
		</main>
	);
}

export default PageTemplate;
