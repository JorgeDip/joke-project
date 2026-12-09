import Text from "../atoms/Text";
import Button from "../atoms/Button";
import Gif from "../atoms/Gif";
import Category from "../atoms/Category";

import type { Joke } from "../../interfaces/ComplexJoke";
import type { Page } from "../../interfaces/Page";

import "./JokeSection.css";
import { useState } from "react";

interface JokeSectionProps {
	joke: Joke;
	handleChangePage: (newPage: Page) => void;
}

function JokeSection({ joke, handleChangePage }: JokeSectionProps) {
	const [showPunchline, setShowPunchline] = useState(false);
	const handleGetJoke = () => {
		handleChangePage("joke");
		setShowPunchline(false);
	};

	if (joke.type === "twopart") {
		return (
			<section className='joke-section'>
				<Category name={joke.category} />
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

				<Button onClick={() => handleGetJoke()}>Get a new Joke</Button>
			</section>
		);
	}

	return (
		<section className='joke-section'>
			<Category name={joke.category} />
			<Text>{joke.joke}</Text>

			<Button onClick={() => handleGetJoke()}>Get a new Joke</Button>
		</section>
	);
}

export default JokeSection;
