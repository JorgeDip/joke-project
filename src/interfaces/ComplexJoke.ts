interface JokeBase {
	error: false;
	category: string;
	flags: JokeFlags;
	safe: boolean;
	id: number;
	lang: string;
}

interface JokeFlags {
	nsfw: boolean;
	religious: boolean;
	political: boolean;
	racist: boolean;
	sexist: boolean;
	explicit: boolean;
}

interface TwoPartJoke extends JokeBase {
	type: "twopart";
	setup: string;
	delivery: string;
}

interface SingleJoke extends JokeBase {
	type: "single";
	joke: string;
}

export type Joke = TwoPartJoke | SingleJoke;

export interface JokeError {
	error: true;
	internalError: boolean;
	code: number;
	message: string;
	causedBy: string[];
	additionalInfo: string;
	timestamp: number;
}

export type JokeApiResponse = Joke | JokeError;
