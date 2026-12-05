import Gif from "../atoms/Gif";
function ErrorSection() {
	return (
		<section>
			<p>Something went wrong with the connnection, it's no joke :(</p>
			<Gif variant='error' />
		</section>
	);
}

export default ErrorSection;
