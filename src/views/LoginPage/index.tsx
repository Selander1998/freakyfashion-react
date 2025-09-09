import { useState } from "react";
import { useAuth } from "../../hooks/index";

export const LoginPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const { login, logout } = useAuth();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		const success = await login(email, password);
		if (!success) {
			alert("Login failed");
		} else {
			alert(`Logged in as ${localStorage.getItem("token")}`);
		}
	};

	return (
		<div className="w-full md:w-3/5 lg:w-2/5 mx-auto mt-8 p-4">
			<div className="space-y-4">
				<div>
					<label className="block text-sm text-gray-800 mb-1">E-post</label>
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						className="w-full px-2 py-1 border border-gray-400 bg-white text-sm"
						required
					/>
				</div>

				<div>
					<label className="block text-sm text-gray-800 mb-1">Lösenord</label>
					<input
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						className="w-full px-2 py-1 border border-gray-400 bg-white text-sm"
						required
					/>
				</div>

				<div className="flex justify-end mt-4">
					<button
						onClick={handleSubmit}
						className="px-3 py-1 border border-gray-400 bg-white text-sm text-gray-800 hover:bg-gray-50">
						Logga in
					</button>
				</div>
			</div>
			<div>
				<button
					onClick={logout}
					className="x-3 py-1 border border-gray-400 bg-white text-sm text-gray-800 hover:bg-gray-50">
					Logga ut
				</button>

				<button
					onClick={() => alert(localStorage.getItem("token"))}
					className="x-3 py-1 border border-gray-400 bg-white text-sm text-gray-800 hover:bg-gray-50">
					Token
				</button>
			</div>
		</div>
	);
};
