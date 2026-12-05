import Text from "../atoms/Text";
import Button from "../atoms/Button";
import type { Joke } from "../../interfaces/Joke";
import Gif from "../atoms/Gif";

function JokeSection({
	joke,
	showPunchline,
	setShowPunchline,
}: {
	joke: Joke;
	showPunchline: boolean;
	setShowPunchline: (show: boolean) => void;
}) {
	return (
		<section>
			<Text>{joke.setup}</Text>
			<Button onClick={() => setShowPunchline(!showPunchline)}>Reveal Punchline</Button>

			{showPunchline && (
				<>
					<Text>{joke.delivery}</Text>
					<Gif />
				</>
			)}
		</section>
	);
}

export default JokeSection;
