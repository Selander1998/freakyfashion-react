import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { useArticles } from "../../../hooks/useArticles";

const apiUrl = import.meta.env.VITE_API_URL;

type CardProps = {
	name: string;
	price: number;
	slug: string;
	brand: string;
	createdAt: Date;
};

const isItemNew = (createdAt: Date) => {
	const today = new Date();
	const dayDifference = (today.getTime() - createdAt.getTime()) / (1000 * 60 * 60 * 24);
	return dayDifference < 7;
};

const isItemHidden = (createdAt: Date) => {
	const now = new Date();
	return createdAt.getTime() > now.getTime();
};

const Card = ({ name, price, slug, brand, createdAt }: CardProps) => {
	if (isItemHidden(createdAt)) return null;

	const imageSrc = `${apiUrl}/public/images/products/product-${slug}`;

	return (
		<div className="relative flex flex-col p-1">
			{isItemNew(createdAt) && (
				<p className="absolute top-4 left-4 bg-green-400 text-white text-sm px-2 py-1 rounded border-2 border-white">
					Nyhet
				</p>
			)}
			<a href={`/products/${name}`}>
				<img src={imageSrc} alt={name} className="w-screen h-[500px] object-cover" />{" "}
				{/* Image scaling here is absolute chaos xdd lmao */}
			</a>
			<div className="flex flex-col justify-between flex-1 mt-4">
				<div className="flex justify-between items-center">
					<h3 className="text-sm font-medium">{name}</h3>
					<span className="text-sm">{price}kr</span>
				</div>
				<span className="text-sm text-gray-600 mt-1">{brand}</span>
			</div>
			{/*TODO: Implement favorite functionality */}
			<button className="absolute bottom-22 right-8">
				<FontAwesomeIcon icon={faHeart} className="text-2xl text-black" />
			</button>
		</div>
	);
};

export const ArticleCards = () => {
	const { articles, error, loading } = useArticles(8);

	if (!loading && !error) {
		return (
			<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
				{articles.map((article) => (
					<Card
						key={article.id}
						name={article.name}
						price={article.price}
						slug={article.slug}
						brand={article.brand}
						createdAt={new Date(article.createdAt)}
					/>
				))}
			</div>
		);
	}
};
