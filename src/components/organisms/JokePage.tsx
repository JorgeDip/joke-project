import { useState } from "react";
import type { Joke } from "../../interfaces/Joke";
import Button from "../atoms/Button";
import JokeSection from "../molecules/JokeSection";
import PageTemplate from "../templates/PageTemplate";
import type { Page } from "../../interfaces/Page";

interface JokePageProps {
	joke: Joke;
	handleChangePage: (newPage: Page) => void;
}

function JokePage({ joke, handleChangePage }: JokePageProps) {
	const [showPunchline, setShowPunchline] = useState(false);
	const handleGetJoke = () => {
		handleChangePage("joke");
		setShowPunchline(false);
	};
	return (
		<PageTemplate>
			<JokeSection joke={joke} showPunchline={showPunchline} setShowPunchline={setShowPunchline} />

			<Button onClick={() => handleGetJoke()}>Get a new Joke</Button>
		</PageTemplate>
	);
}

export default JokePage;
