// Create slug from category name using regex i found on stackoverflow
// https://stackoverflow.com/questions/1053902/how-to-convert-a-title-to-a-url-slug-in-jquery

export function generateSlug(retVal: string): string {
	const slug =
		typeof retVal === "string"
			? retVal
					.toLowerCase()
					.replace(/[^\w\s-]/g, "")
					.replace(/\s+/g, "-")
					.replace(/-+/g, "-")
			: "";

	return slug;
}
