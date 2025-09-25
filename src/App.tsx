import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"

import { AuthProvider } from "./context/auth-context";

import { NavBar } from "./components/navbar/navbar"
import { Home } from "./pages/home/home"
import { Footer } from "./components/footer/footer"
import { LoginAdmin } from "./pages/login/login-adm"
// import { Agendamento } from "./pages/agendamento/agendamento"

import { useAuthentication } from "./hooks/useAuthentication";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react"
import { AdminPage } from "./pages/admin/admin-page";

function App() {

  const [user, setUser] = useState<any>(undefined);

  const { auth } = useAuthentication();

  const loadingUser = user === undefined;

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
  }, [auth]);

  if (loadingUser) {
    return <p>Carregando...</p>;
  }

  return (
    <AuthProvider value={{ user }}>
      <div className="flex flex-col min-h-screen">
        <BrowserRouter>
          <NavBar />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<LoginAdmin />} />
              <Route path="/home/admin" element={user ? <AdminPage />: <Navigate to="/login" />} />
            </Routes>
          </div>
          <Footer />
        </BrowserRouter>
      </div>
    </AuthProvider>
  )
}

export default App
