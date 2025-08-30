import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const Login = () => {
    const [state, setState] = React.useState("login");
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const { setUser } = useAppContext();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        
        try {
            const url = state === "login" ? "http://localhost:8000/api/user/login" : "http://localhost:8000/api/user/register";
            const body = state === "login" ? { email, password } : { name, email, password };
            
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(body),
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Store token in localStorage
                localStorage.setItem("token", data.token);
                
                // Fetch user data
                const userResponse = await fetch("http://localhost:8000/api/user/data", {
                    headers: {
                        "Authorization": `Bearer ${data.token}`,
                    },
                });
                
                const userData = await userResponse.json();
                if (userData.success) {
                    setUser(userData.user);
                }
            } else {
                setError(data.message);
            }
        } catch (error) {
            setError("Network error. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] text-gray-600 dark:text-gray-300 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 backdrop-blur-sm"
        >
            <p className="text-2xl font-medium m-auto">
                <span className="text-purple-700 dark:text-purple-400">User</span> {state === "login" ? "Login" : "Sign Up"}
            </p>
            
            {error && (
                <div className="w-full p-3 text-sm text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
                    {error}
                </div>
            )}
            {state === "register" && (
                <div className="w-full">
                    <p>Name</p>
                    <input
                        onChange={(e) => setName(e.target.value)}
                        value={name}
                        placeholder="type here"
                        className="border border-gray-200 dark:border-gray-600 rounded w-full p-2 mt-1 outline-purple-700 dark:outline-purple-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                        type="text"
                        required
                    />
                </div>
            )}
            <div className="w-full ">
                <p>Email</p>
                <input
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    placeholder="type here"
                    className="border border-gray-200 dark:border-gray-600 rounded w-full p-2 mt-1 outline-purple-700 dark:outline-purple-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    type="email"
                    required
                />
            </div>
            <div className="w-full ">
                <p>Password</p>
                <input
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    placeholder="type here"
                    className="border border-gray-200 dark:border-gray-600 rounded w-full p-2 mt-1 outline-purple-700 dark:outline-purple-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    type="password"
                    required
                />
            </div>
            {state === "register" ? (
                <p>
                    Already have an account?{" "}
                    <span onClick={() => setState("login")} className="text-purple-700 dark:text-purple-400 cursor-pointer hover:underline">
                        click here
                    </span>
                </p>
            ) : (
                <p>
                    Create an account?{" "}
                    <span onClick={() => setState("register")} className="text-purple-700 dark:text-purple-400 cursor-pointer hover:underline">
                        click here
                    </span>
                </p>
            )}
            <button 
                type='submit' 
                disabled={loading}
                className="bg-purple-700 hover:bg-purple-800 dark:bg-purple-600 dark:hover:bg-purple-700 transition-all text-white w-full py-2 rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
                {loading ? "Loading..." : (state === "register" ? "Create Account" : "Login")}
            </button>
        </form>
    );
};

export default Login;
