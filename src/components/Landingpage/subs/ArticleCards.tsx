import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { useArticles } from "../../../hooks/useArticles";
import { useFavorites } from "../../../hooks/useFavorites";

const apiUrl = import.meta.env.VITE_API_URL;

type CardProps = {
	id: number;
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

const Card = ({ id, name, price, slug, brand, createdAt }: CardProps) => {
	const { toggleFavorite, isFavorited } = useFavorites();

	if (isItemHidden(createdAt)) return null;

	const favorited = isFavorited(id);

	const handleFavoriteClick = (e: React.MouseEvent) => {
		e.preventDefault();
		toggleFavorite(id);
	};

	return (
		<div className="relative flex flex-col p-1">
			{isItemNew(createdAt) && (
				<p className="absolute top-4 left-4 bg-green-400 text-white text-sm px-2 py-1 rounded border-2 border-white z-10">
					Nyhet
				</p>
			)}
			<a href={`/products/${name}`}>
				<img
					src={`${apiUrl}/images/products/${slug}.png`}
					alt={name}
					className="w-screen h-[500px] object-cover"
				/>
				{/* Image scaling here is absolute chaos xdd lmao */}
			</a>
			<div className="flex flex-col justify-between flex-1 mt-4">
				<div className="flex justify-between items-center">
					<h3 className="text-sm font-medium">{name}</h3>
					<span className="text-sm">{price}kr</span>
				</div>
				<span className="text-sm text-gray-600 mt-1">{brand}</span>
			</div>
			<button
				className="absolute bottom-22 right-8 z-10 p-2 hover:scale-110 transition-transform"
				onClick={handleFavoriteClick}
				aria-label={favorited ? "Remove from favorites" : "Add to favorites"}>
				<FontAwesomeIcon
					icon={faHeart}
					className={`text-2xl ${favorited ? "text-red-500" : "text-black"}`}
				/>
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
						id={article.id}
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
