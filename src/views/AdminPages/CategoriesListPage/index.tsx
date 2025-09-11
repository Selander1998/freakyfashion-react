import { Link } from "react-router-dom";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useState } from "react";
import { Sidebar } from "../sidebar";
const apiUrl = import.meta.env.VITE_API_URL;

export const AdminCategoriesListPage = () => {
	type category = {
		id: number;
		label: string;
	};

	const [categories, setCategories] = useState<category[]>([]);

	const fetchAllCategories = async () => {
		try {
			const response = await fetch(`${apiUrl}/api/fetchAllCategories`);
			if (!response.ok) {
				throw new Error("Categories not found");
			}
			const data = await response.json();
			setCategories(Array.isArray(data) ? data : [data]);
		} catch (error) {
			console.error("Error fetching categories:", error);
		}
	};

	useEffect(() => {
		fetchAllCategories();
	}, []);

	const handleDeleteCategory = async (id: number) => {
		try {
			const response = await fetch(`${apiUrl}/api/deleteCategory/${id}`, {
				method: "DELETE",
			});

			if (!response.ok) {
				throw new Error("Failed to delete article");
			}

			setCategories(categories.filter((category) => category.id !== id));
		} catch (error) {
			console.error("Error deleting category:", error);
		}
	};

	return (
		<div className="grid grid-cols-[1fr_3fr] grid-rows-[4.5dvh_92.5dvh] h-screen">
			<div className="col-span-2 bg-black text-white text-2xl p-2">Administration</div>

			<div>
				<Sidebar />
			</div>

			<main className="flex flex-col p-4 gap-4">
				<div className="flex justify-between items-center preamble">
					<h3 className="text-xl font-semibold">Kategorier</h3>
					<Link to="/admin/categories/new">
						<button className="p-2 rounded-lg shadow-2xs border-2 shadow-black cursor-pointer">
							Ny kategori
						</button>
					</Link>
				</div>

				<div className="overflow-x-auto">
					<table className="w-full border-collapse">
						<colgroup>
							<col className="border-2 border-black" />
							<col className="border-2 border-black" />
						</colgroup>

						<thead className="bg-gray-400">
							<tr>
								<th scope="col" className="text-left border-b-2">
									Namn
								</th>
								<th scope="col" className="text-left border-b-2"></th>
							</tr>
						</thead>

						<tbody className="[&>tr:nth-child(odd)]:bg-gray-300">
							{categories.map((category) => (
								<tr key={category.id}>
									<td className="py-1 pl-1">{category.label}</td>
									<td className="py-0.5 pl-1">
										<div className="flex justify-evenly table-icons">
											<FontAwesomeIcon
												icon={faTrashCan}
												className="cursor-pointer"
												onClick={() => handleDeleteCategory(category.id)}
											/>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</main>
		</div>
	);
};
