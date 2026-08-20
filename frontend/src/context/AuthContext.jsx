import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedToken = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        if (storedToken && storedUser) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
        }

        setLoading(false);
    }, []);

    function login(tokenData, userData) {
        localStorage.setItem("token", tokenData);

        localStorage.setItem(
            "user",
            JSON.stringify(userData)
        );

        setToken(tokenData);
        setUser(userData);
    }

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);
    }

    function hasRole(...roles) {
        return !!user && roles.includes(user.rol);
    }

    const isAdmin = hasRole("admin");

    const isRecepcionista =
        hasRole("recepcionista");

    const isProfesional =
        hasRole("profesional");

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                logout,
                isAuthenticated: !!token,
                hasRole,
                isAdmin,
                isRecepcionista,
                isProfesional,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}