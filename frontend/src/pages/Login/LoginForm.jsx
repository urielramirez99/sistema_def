import { useState } from "react";
import { useNavigate } from "react-router-dom";

import authService from "@/services/auth.service";
import { useAuth } from "@/context/AuthContext";

import {
    Button,
    Input,
    Card,
    Alert,
} from "@/components/ui";

function LoginForm() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const response = await authService.login(form);

            login(
                response.payload.token,
                response.payload.user
            );

            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Usuario o contraseña incorrectos"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <Card className="w-full max-w-md">

            <h1 className="text-3xl font-bold text-center mb-2">
                Sistema de Gestión
            </h1>

            <p className="text-center text-gray-500 mb-8">
                Centro de Depilación Láser
            </p>

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >

                <Input
                    id="email"
                    label="Email"
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Ingrese su email"
                    required
                />

                <Input
                    id="password"
                    label="Contraseña"
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Ingrese su contraseña"
                    required
                />

                {error && (
                    <Alert>
                        {error}
                    </Alert>
                )}

                <Button
                    type="submit"
                    loading={loading}
                >
                    Iniciar sesión
                </Button>

            </form>

        </Card>
    );
}

export default LoginForm;