import { useState } from "react";
import type { Joke } from "../../interfaces/Joke";
import Button from "../atoms/Button";
import JokeSection from "../molecules/JokeSection";

function JokePage({
	joke,
	handleChangePage,
}: {
	joke: Joke;
	handleChangePage: (newPage: string) => void;
}) {
	const [showPunchline, setShowPunchline] = useState(false);
	const handleGetJoke = () => {
		handleChangePage("joke");
		setShowPunchline(false);
	};
	return (
		<main>
			<h1>LOL Generator</h1>

			<JokeSection joke={joke} showPunchline={showPunchline} setShowPunchline={setShowPunchline} />

			<Button onClick={() => handleGetJoke()}>Get a new Joke</Button>
		</main>
	);
}

export default JokePage;
