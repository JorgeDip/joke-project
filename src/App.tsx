import { useEffect, useState } from "react";

import "./App.css";

import MainPage from "./components/organisms/MainPage";
import JokePage from "./components/organisms/JokePage";
import ErrorPage from "./components/organisms/ErrorPage";

import { getJoke } from "./service/jokeApi";

import type { Joke, JokeError } from "./interfaces/ComplexJoke";
import type { Page } from "./interfaces/Page";

function App() {
	const [page, setPage] = useState<Page>("main");
	const [joke, setJoke] = useState<Joke | null>(null);
	const [error, setError] = useState<JokeError | null>(null);

	const newJoke = () => {
		getJoke()
			.then((joke) => {
				setJoke(joke as Joke);
			})
			.catch((error) => {
				setError(error as JokeError);
			});
	};

	useEffect(() => {
		newJoke();
	}, []);

	const handleChangePage = (newPage: Page) => {
		setPage(newPage);
		newJoke();
	};

	if (page === "joke" && joke) {
		return <JokePage joke={joke} handleChangePage={handleChangePage} />;
	}

	if (error) {
		return <ErrorPage error={error} />;
	}

	return <MainPage setPage={setPage} />;
}

export default App;
