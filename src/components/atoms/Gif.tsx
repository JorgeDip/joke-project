function Gif({ variant = "default" }: { variant?: string }) {
	const randomNumber = Math.round(Math.random() * 6);

	if (variant === "error") {
		return <img src={`/img/sad-pikachu.gif`} alt='Error pikachu' />;
	}

	return <img src={`/img/lol${randomNumber}.gif`} alt='Joke' />;
}

export default Gif;
