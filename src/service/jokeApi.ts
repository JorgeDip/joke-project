import type { Joke } from "../interfaces/ComplexJoke";

export function getJoke(): Promise<Joke> {
	return fetch(
		"https://v2.jokeapi.dev/joke/Any?blacklistFlags=nsfw,religious,political,racist,sexist,explicit&type=twopart",
	)
		.then((response) => response.json())
		.then((data) => data as Joke);
}
