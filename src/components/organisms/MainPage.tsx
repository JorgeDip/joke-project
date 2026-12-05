import Button from "../atoms/Button";
import PageTemplate from "../templates/PageTemplate";
import type { Page } from "../../interfaces/Page";

interface MainPageProps {
	setPage: React.Dispatch<React.SetStateAction<Page>>;
}

function MainPage({ setPage }: MainPageProps) {
	return (
		<PageTemplate title='LOL Generator'>
			<Button onClick={() => setPage("joke")}>Get a Joke</Button>
		</PageTemplate>
	);
}

export default MainPage;
