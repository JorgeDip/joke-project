export interface Joke {
	error: boolean;
	category: string;
	type: "twopart";
	setup: string;
	delivery: string;
	flags: {
		nsfw: boolean;
		religious: boolean;
		political: boolean;
		racist: boolean;
		sexist: boolean;
		explicit: boolean;
	};
	safe: boolean;
	id: number;
	lang: string;
}

export interface JokeError {
	error: true;
	internalError: boolean;
	code: number;
	message: string;
	causedBy: string[];
	additionalInfo: string;
	timestamp: number;
}
