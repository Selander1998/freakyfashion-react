import { useState } from "react";
import { useAuth } from "../../hooks/index";
import { Link } from "react-router-dom";

export const LoginPage = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const { login, logout } = useAuth();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (localStorage.getItem("token")) {
			logout();
			alert("Logged out");
			return;
		}

		const success = await login(email, password);
		if (!success) {
			alert("Login failed");
		} else {
			alert(`Logged in as ${localStorage.getItem("token")}`);
		}
	};

	return (
		<div className="w-full md:w-3/5 lg:w-2/5 mx-auto mt-8 p-4">
			<h1 className="text-center text-2xl font-bold mb-4">Logga in</h1>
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

				<div className="flex justify-end mt-4 gap-2">
					<Link to={"/register"}>
						<button className="x-3 py-1 border border-gray-400 bg-white text-sm text-gray-800 hover:bg-gray-50">
							Registrera konto
						</button>
					</Link>
					<button
						onClick={handleSubmit}
						className="px-3 py-1 border border-gray-400 bg-white text-sm text-gray-800 hover:bg-gray-50">
						Logga in
					</button>
				</div>
			</div>
		</div>
	);
};
