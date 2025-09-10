import { useState } from "react";

const apiUrl = import.meta.env.VITE_API_URL;

export const RegisterPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState("");
	const [success, setSuccess] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");
		setIsLoading(true);

		try {
			const response = await fetch(`${apiUrl}/api/auth/register`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					email,
					password,
				}),
			});

			const data = await response.json();

			if (!response.ok) {
				throw new Error(data.error || "Registration failed");
			}

			setSuccess(true);
			setEmail("");
			setPassword("");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Registration failed");
		} finally {
			setIsLoading(false);
		}
	};

	if (success) {
		return (
			<div className="w-full md:w-3/5 lg:w-2/5 mx-auto mt-8 p-4">
				<div className="text-center">
					<p className="text-gray-600">Ditt konto har skapats.</p>
				</div>
			</div>
		);
	}

	return (
		<div className="w-full md:w-3/5 lg:w-2/5 mx-auto mt-8 p-4">
			<h1 className="text-center text-2xl font-bold mb-4">Registrera konto</h1>

			{error && (
				<div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 text-sm">
					{error}
				</div>
			)}

			<div className="space-y-4">
				<div>
					<label className="block text-sm text-gray-800 mb-1">E-post</label>
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						className="w-full px-2 py-1 border border-gray-400 bg-white text-sm focus:outline-none focus:border-blue-500"
						required
						disabled={isLoading}
					/>
				</div>

				<div>
					<label className="block text-sm text-gray-800 mb-1">Lösenord</label>
					<input
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						className="w-full px-2 py-1 border border-gray-400 bg-white text-sm focus:outline-none focus:border-blue-500"
						required
						disabled={isLoading}
					/>
				</div>

				<div className="flex justify-center mt-4">
					<button
						onClick={handleSubmit}
						disabled={isLoading}
						className="px-3 py-1 border border-gray-400 bg-white text-sm text-gray-800 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed">
						{isLoading ? "Registrerar..." : "Registrera"}
					</button>
				</div>
			</div>
		</div>
	);
};
