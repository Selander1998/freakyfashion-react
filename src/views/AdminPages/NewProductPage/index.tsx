import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Category, useCategories } from "../../../hooks/useCategories";

const apiUrl = import.meta.env.VITE_API_URL;

export const AdminNewProductPage = () => {
	const navigate = useNavigate();
	const [imageFile, setImageFile] = useState<File | null>(null);
	const [imagePreview, setImagePreview] = useState<string>("");
	const [isUploading, setIsUploading] = useState(false);

	const { categories, error, loading } = useCategories();

	if (loading || error) {
		return <p>Loading categories...</p>;
	}

	const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (file) {
			setImageFile(file);
			// Create preview URL
			const previewUrl = URL.createObjectURL(file);
			setImagePreview(previewUrl);
		}
	};

	const uploadImage = async (file: File): Promise<string> => {
		const formData = new FormData();
		formData.append("image", file);

		const response = await fetch(`${apiUrl}/api/uploadImage`, {
			method: "POST",
			body: formData,
		});

		if (!response.ok) {
			const errorData = await response.json();
			throw new Error(errorData.error || "Failed to upload image");
		}

		const data = await response.json();
		return data.imageUrl; // Should return something like "/images/products/filename.jpg"
	};

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setIsUploading(true);

		if (imageFile) {
			await uploadImage(imageFile);
		} else {
			alert("No image file selected");
		}

		const formData = new FormData(event.target as HTMLFormElement);
		const productName = formData.get("name");
		// Create slug from product name using regex i found on stackoverflow
		// https://stackoverflow.com/questions/1053902/how-to-convert-a-title-to-a-url-slug-in-jquery
		const slug =
			typeof productName === "string"
				? productName
						.toLowerCase()
						.replace(/[^\w\s-]/g, "")
						.replace(/\s+/g, "-")
						.replace(/-+/g, "-")
				: "";

		const product = {
			name: productName,
			slug: slug,
			description: formData.get("description"),
			brand: formData.get("brand"),
			sku: formData.get("sku"),
			price: parseFloat((formData.get("price") as string) || "0"),
			createdAt: formData.get("publishingDate"),
		};

		try {
			const response = await fetch(`${apiUrl}/api/createArticle`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(product),
			});
			if (!response.ok) {
				const errorData = await response.json();
				throw new Error(errorData.error || "Failed to create product");
			}
			navigate("/admin/products");
		} catch (error) {
			console.error("Error creating product:", error);
		} finally {
			setIsUploading(false);
		}
	};

	return (
		<div className="grid grid-cols-[1fr_3fr] grid-rows-[4.5dvh_92.5dvh] h-screen">
			<div className="col-span-2 bg-black text-white text-2xl p-2">Administration</div>

			<div className="text-2xl font-bold bg-gray-300 pl-6 pt-4 h-full border-r-2">Produkter</div>

			<main className="flex flex-col p-4 gap-4 overflow-y-auto">
				<div className="flex flex-col gap-2">
					<h3 className="text-xl font-semibold mb-2">Ny produkt</h3>
					<form id="new-product-form" className="flex flex-col gap-3" onSubmit={handleSubmit}>
						<div className="flex flex-col gap-1">
							<span>Namn</span>
							<input
								className="w-2/5 p-0.5 border rounded"
								name="name"
								type="text"
								placeholder="Ange namn"
								maxLength={25}
								required
							/>
						</div>

						<div className="flex flex-col gap-1 max-w-[65%]">
							<span>Beskrivning</span>
							<textarea
								className="p-0.5 resize-none border rounded"
								name="description"
								rows={5}
								placeholder="Ange beskrivning"
								required></textarea>
						</div>

						<div className="flex flex-col gap-1">
							<span>Produktbild</span>
							<input
								className="max-w-[50%] p-0.5 border rounded"
								type="file"
								accept="image/*"
								onChange={handleImageChange}
								required
							/>
							{imagePreview && (
								<div className="mt-2">
									<img
										src={imagePreview}
										alt="Preview"
										className="max-w-[200px] max-h-[200px] object-contain border rounded"
									/>
								</div>
							)}
						</div>

						<div className="flex flex-col gap-1">
							<span>Märke</span>
							<input className="w-2/5 p-0.5 border rounded" name="brand" type="text" required />
						</div>

						<div className="flex flex-col gap-1">
							<span>SKU</span>
							<input
								className="w-2/5 p-0.5 border rounded"
								name="sku"
								type="text"
								placeholder="Ange SKU"
								maxLength={6}
								pattern="^[A-Z]{3}\d{3}$"
								required
							/>
						</div>

						<div className="flex flex-col gap-1">
							<span>Pris</span>
							<input className="w-2/5 p-0.5 border rounded" name="price" type="text" required />
						</div>

						<div className="flex flex-col gap-1">
							<span>Publiseringsdatum</span>
							<input className="w-2/5 p-0.5 border rounded" name="publishingDate" type="date" />
						</div>

						<div className="flex flex-col gap-1">
							<span>Kategori</span>
							<select className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
								<option value="">Välj kategori</option>
								{categories.map((category: Category) => (
									<option key={category.id} value={category.name}>
										{category.label}
									</option>
								))}
							</select>
						</div>

						<button
							className="mt-2 py-2 px-4 border border-black rounded-lg shadow-sm w-[120px] justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
							type="submit"
							disabled={isUploading}>
							{isUploading ? "Laddar upp..." : "Lägg till"}
						</button>
					</form>
				</div>
			</main>
		</div>
	);
};
