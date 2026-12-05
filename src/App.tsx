import { useEffect, useState } from "react";
import "./App.css";
import MainPage from "./components/organisms/MainPage";
import JokePage from "./components/organisms/JokePage";
import { getJoke } from "./service/jokeApi";
import type { Joke, JokeError } from "./interfaces/Joke";

function App() {
	const [page, setPage] = useState("main");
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

	const handleChangePage = (newPage: string) => {
		setPage(newPage);
		newJoke();
	};

	if (page === "joke" && joke) {
		return <JokePage joke={joke} handleChangePage={handleChangePage} />;
	}

	if (error) {
		return <div>Error: {error.message}</div>;
	}

	return <MainPage setPage={setPage} />;
}

export default App;
