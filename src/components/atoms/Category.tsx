import "./Category.css";

interface CategoryProps {
	name: string;
}

function Category({ name }: CategoryProps) {
	return <span className='category'>{name}</span>;
}

export default Category;
