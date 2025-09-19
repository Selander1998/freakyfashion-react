import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";

const apiUrl = import.meta.env.VITE_API_URL;

type Article = {
	id: string;
	name: string;
	price: number;
	slug: string;
	brand: string;
	createdAt: string;
	category?: string;
};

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
					className="w-full h-[500px] object-cover"
				/>
			</a>
			<div className="flex flex-col justify-between flex-1 mt-4">
				<div className="flex justify-between items-center">
					<h3 className="text-sm font-medium">{name}</h3>
					<span className="text-sm">{price}kr</span>
				</div>
				<span className="text-sm text-gray-600 mt-1">{brand}</span>
			</div>
			<button className="absolute bottom-22 right-8">
				<FontAwesomeIcon icon={faHeart} className="text-2xl text-black" />
			</button>
		</div>
	);
};

const CategoryArticleCards = ({ articles }: { articles: Article[] }) => {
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
};

export const CategoryPage = () => {
	const { name } = useParams<{ name: string }>();
	const [articles, setArticles] = useState<Article[]>([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		const fetchCategoryArticles = async () => {
			if (!name) return;

			try {
				setLoading(true);
				setError(null);

				const response = await fetch(`${apiUrl}/api/fetchAllArticles`);

				if (!response.ok) {
					throw new Error("Failed to fetch articles");
				}

				const data = await response.json();

				const filteredData = data.filter(
					(article: Article) => article.category?.toLowerCase() === name.toLowerCase()
				);
				setArticles(filteredData);
			} catch (err: unknown) {
				if (err instanceof Error) {
					setError(err.message);
				} else if (typeof err === "string") {
					setError(err);
				} else {
					setError("An unknown error occurred");
				}
				console.error("Error fetching category articles:", err);
			} finally {
				setLoading(false);
			}
		};

		fetchCategoryArticles();
	}, [name]);

	if (loading) {
		return (
			<div className="flex justify-center items-center min-h-64">
				<p className="text-lg">Loading...</p>
			</div>
		);
	}

	if (error) {
		return (
			<div className="flex justify-center items-center min-h-64">
				<div className="text-center">
					<h2 className="text-xl font-semibold mb-2">Error</h2>
					<p className="text-red-600">{error}</p>
				</div>
			</div>
		);
	}

	if (articles.length === 0) {
		return (
			<div className="flex justify-center items-center min-h-64">
				<div className="text-center">
					<h2 className="text-xl font-semibold mb-2">Inga artiklar hittades</h2>
					<p className="text-gray-600">Inga artiklar hittades i "{name}" kategorin.</p>
				</div>
			</div>
		);
	}

	return (
		<div className="container mx-auto px-4 py-8">
			<div className="mb-8">
				<h1 className="text-3xl font-bold capitalize mb-2">{name}</h1>
				<p className="text-gray-600">
					{articles.length} {articles.length === 1 ? "artikel" : "artiklar"}
				</p>
			</div>
			<CategoryArticleCards articles={articles} />
		</div>
	);
};
