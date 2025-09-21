import React, { createContext, useContext, useState, useEffect } from "react";

const apiUrl = import.meta.env.VITE_API_URL;
interface User {
	id: number;
	email: string;
	admin: boolean;
}

interface AuthContextType {
	user: User | null;
	login: (email: string, password: string) => Promise<boolean>;
	logout: () => void;
	isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const [user, setUser] = useState<User | null>(null);
	const [isLoading, setIsLoading] = useState(true);

	// Check if user is logged in on app start
	useEffect(() => {
		const token = localStorage.getItem("token");
		if (token) {
			fetch(`${apiUrl}/api/auth/user`, {
				headers: { Authorization: `Bearer ${token}` },
			})
				.then((res) => res.json())
				.then((data) => {
					if (data.user) setUser(data.user);
				})
				.catch(() => localStorage.removeItem("token"))
				.finally(() => setIsLoading(false));
		} else {
			setIsLoading(false);
		}
	}, []);

	const login = async (email: string, password: string): Promise<boolean> => {
		try {
			const response = await fetch(`${apiUrl}/api/auth/login`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email, password }),
			});

			if (response.ok) {
				const data = await response.json();
				localStorage.setItem("token", data.token);
				setUser(data.user);
				return true;
			} else {
				console.error("Login failed:", response.status, response.statusText);
				return false;
			}
		} catch (error) {
			console.error("Login error:", error);
			return false;
		}
	};

	const logout = () => {
		localStorage.removeItem("token");
		setUser(null);
	};

	return (
		<AuthContext.Provider value={{ user, login, logout, isLoading }}>
			{children}
		</AuthContext.Provider>
	);
};

// idk, export is valid from index but still shows warning, whatever
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error("useAuth must be used within AuthProvider");
	}
	return context;
};
