export const Sidebar = () => {
	const elements = [
		{ label: "Produkter", link: "/admin/products" },
		{ label: "Kategorier", link: "/admin/categories" },
	];

	return (
		<div className="text-2xl font-bold bg-gray-300 pl-6 pt-4 h-full border-r-2">
			{elements.map((element) => (
				<a key={element.label} href={element.link} className="block py-2 px-4">
					{element.label}
				</a>
			))}
		</div>
	);
};
