import Text from "../atoms/Text";
import Button from "../atoms/Button";
import Gif from "../atoms/Gif";

import type { Joke } from "../../interfaces/Joke";

import "./JokeSection.css";

interface JokeSectionProps {
	joke: Joke;
	showPunchline: boolean;
	setShowPunchline: (show: boolean) => void;
}

function JokeSection({ joke, showPunchline, setShowPunchline }: JokeSectionProps) {
	return (
		<section className='joke-section'>
			<Text>{joke.setup}</Text>
			<Button variant='secondary' onClick={() => setShowPunchline(true)} disabled={showPunchline}>
				Reveal Punchline
			</Button>

			{showPunchline && (
				<div>
					<Text variant='delivery'>{joke.delivery}</Text>
					<Gif />
				</div>
			)}
		</section>
	);
}

export default JokeSection;
