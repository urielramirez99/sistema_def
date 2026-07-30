import { useEffect, useState } from "react";

import Layout from "@/components/layout/Layout";

import PageHeader from "@/components/common/PageHeader";
import SearchInput from "@/components/common/SearchInput";

import UserService from "@/services/user.service";

function UsuariosPage() {

    const [usuarios, setUsuarios] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    async function loadUsuarios() {
        try {
            setLoading(true);
            const response =
                await UserService.getAll();
            setUsuarios(response.payload);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadUsuarios();
    }, []);

    return (

        <Layout>

            <div className="space-y-6">

                <PageHeader
                    title="Usuarios"
                    subtitle="Administración de usuarios del sistema"
                />

                <SearchInput
                    value={search}
                    onChange={setSearch}
                    placeholder="Buscar usuario..."
                />
                {loading
                    ? "Cargando..."
                    : (
                        <pre>
                            {JSON.stringify(
                                usuarios,
                                null,
                                2
                            )}
                        </pre>
                    )}
            </div>

        </Layout>
    );
}

export default UsuariosPage;