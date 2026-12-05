import Button from "../atoms/Button";

function MainPage({ setPage }: { setPage: React.Dispatch<React.SetStateAction<string>> }) {
	return (
		<main>
			<h1>LOL Generator</h1>

			<Button onClick={() => setPage("joke")}>Get a Joke</Button>
		</main>
	);
}

export default MainPage;
