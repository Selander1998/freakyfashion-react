// Create slug from category name using regex i found on stackoverflow
// https://stackoverflow.com/questions/1053902/how-to-convert-a-title-to-a-url-slug-in-jquery
// Create slug from input, converts ÅÄÖ to AAO
export function generateSlug(retVal: string): string {
	const transliterationMap: Record<string, string> = {
		å: "a",
		ä: "a",
		ö: "o",
		Å: "A",
		Ä: "A",
		Ö: "O",
	};

	const slug =
		typeof retVal === "string"
			? retVal
					.toLowerCase()
					// First transliterate special characters
					.replace(/[åäöÅÄÖ]/g, (match) => transliterationMap[match] || match)
					// Then apply ASCII-only regex
					.replace(/[^\w\s-]/g, "")
					.replace(/\s+/g, "-")
					.replace(/-+/g, "-")
					.trim()
					.replace(/^-+|-+$/g, "")
			: "";

	return slug;
}
