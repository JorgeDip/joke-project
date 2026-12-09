import type { Joke } from "../../interfaces/ComplexJoke";
import JokeSection from "../molecules/JokeSection";
import PageTemplate from "../templates/PageTemplate";
import type { Page } from "../../interfaces/Page";

interface JokePageProps {
	joke: Joke;
	handleChangePage: (newPage: Page) => void;
}

function JokePage({ joke, handleChangePage }: JokePageProps) {
	return (
		<PageTemplate>
			<JokeSection joke={joke} handleChangePage={handleChangePage} />
		</PageTemplate>
	);
}

export default JokePage;
