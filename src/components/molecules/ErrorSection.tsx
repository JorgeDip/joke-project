import Gif from "../atoms/Gif";

interface ErrorSectionProps {
	error: { message: string };
}

function ErrorSection({
	error = { message: "Something went wrong with the connnection, it's no joke :(" },
}: ErrorSectionProps) {
	return (
		<section>
			<p>{error.message}</p>
			<Gif variant='error' />
		</section>
	);
}

export default ErrorSection;
