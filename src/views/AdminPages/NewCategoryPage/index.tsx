import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "../sidebar";

const apiUrl = import.meta.env.VITE_API_URL;

export const AdminNewCategoryPage = () => {
	const navigate = useNavigate();
	const [imageFile, setImageFile] = useState<File | null>(null);
	const [imagePreview, setImagePreview] = useState<string>("");
	const [isUploading, setIsUploading] = useState(false);

	const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const file = event.target.files?.[0];
		if (file) {
			setImageFile(file);
			const previewUrl = URL.createObjectURL(file);
			setImagePreview(previewUrl);
		}
	};

	const uploadImage = async (file: File): Promise<string> => {
		const formData = new FormData();
		formData.append("image", file);

		const response = await fetch(`${apiUrl}/api/uploadImage?type=categories`, {
			method: "POST",
			body: formData,
		});

		if (!response.ok) {
			const errorData = await response.json();
			throw new Error(errorData.error || "Failed to upload image");
		}

		const data = await response.json();
		return data.imageUrl; // Should return something like "/images/categories/filename.jpg"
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
		const categoryName = formData.get("name");
		// Create slug from category name using regex i found on stackoverflow
		// https://stackoverflow.com/questions/1053902/how-to-convert-a-title-to-a-url-slug-in-jquery

		const slug =
			typeof categoryName === "string"
				? categoryName
						.toLowerCase()
						.replace(/[^\w\s-]/g, "")
						.replace(/\s+/g, "-")
						.replace(/-+/g, "-")
				: "";

		const category = {
			name: slug,
			label: categoryName,
		};

		try {
			const response = await fetch(`${apiUrl}/api/createCategory`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(category),
			});
			if (!response.ok) {
				const errorData = await response.json();
				throw new Error(errorData.error || "Failed to create category");
			}
			navigate("/admin/categories");
		} catch (error) {
			console.error("Error creating category:", error);
		} finally {
			setIsUploading(false);
		}
	};

	return (
		<div className="grid grid-cols-[1fr_3fr] grid-rows-[4.5dvh_92.5dvh] h-screen">
			<div className="col-span-2 bg-black text-white text-2xl p-2">Administration</div>

			<Sidebar />

			<main className="flex flex-col p-4 gap-4 overflow-y-auto">
				<div className="flex flex-col gap-2">
					<h3 className="text-xl font-semibold mb-2">Ny kategori</h3>
					<form id="new-category-form" className="flex flex-col gap-8" onSubmit={handleSubmit}>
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

						<div className="flex flex-col gap-1">
							<span>Bild</span>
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

						<button
							className="mt-8 py-2 px-4 border border-black rounded-lg shadow-sm w-[120px] justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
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
