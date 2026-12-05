import type { JokeError } from "../../interfaces/ComplexJoke";
import ErrorSection from "../molecules/ErrorSection";
import PageTemplate from "../templates/PageTemplate";

interface ErrorPageProps {
	error: JokeError;
}

function ErrorPage({ error }: ErrorPageProps) {
	return (
		<PageTemplate title='Error'>
			<ErrorSection error={error} />
		</PageTemplate>
	);
}

export default ErrorPage;
