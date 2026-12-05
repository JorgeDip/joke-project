# LOL Generator

## Author

- Jorge Rodriguez Rodriguez

## Assignment Name and Subject

- **Assignment:** LOL Generator
- **Subject:** Development of Web Interfaces (React)

## Description

LOL Generator is a web application developed with React and TypeScript. It retrieves random two-part jokes from JokeAPI and lets users reveal the punchline. The interface includes random reaction GIFs and an error page for failed API requests.

The project follows an Atomic Design structure and filters NSFW, religious, political, racist, sexist, and explicit content.

## Technologies

- React 19
- TypeScript
- Vite
- CSS
- ESLint
- pnpm
- JokeAPI

## How to Run the Project

### Requirements

- Node.js
- pnpm or npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/JorgeDip/joke-project.git
cd joke-project
```

2. Install the dependencies:

```bash
pnpm install
```

### Development

Start the development server:

```bash
pnpm dev
```

Open the address shown by Vite, normally:

```text
http://localhost:5173/
```

### Available Scripts

| Command        | Description                                           |
| -------------- | ----------------------------------------------------- |
| `pnpm dev`     | Starts the development server.                        |
| `pnpm build`   | Builds the production version into the `docs` folder. |
| `pnpm lint`    | Runs ESLint across the project.                       |
| `pnpm preview` | Locally serves the production build.                  |

### Production Build

```bash
pnpm build
```

The project is configured to publish the production output in the `docs` folder for GitHub Pages.

## Source Repository

- [GitHub repository](https://github.com/JorgeDip/joke-project)

## Deployed Website

- [GitHub Pages](https://jorgedip.github.io/joke-project/)
