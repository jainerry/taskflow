import {
    Routes,
    Route,
    Navigate,
} from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'

import Login from '../pages/Login'
import Register from '../pages/Register'
import Dashboard from '../pages/Dashboard'

function AppRoutes() {
    const { isAuthenticated } = useAuth()

    return (
        <Routes>
            <Route
                path="/"
                element={
                    <Navigate
                        to={
                            isAuthenticated
                                ? '/dashboard'
                                : '/login'
                        }
                        replace
                    />
                }
            />

            <Route
                path="/login"
                element={
                    isAuthenticated
                        ? <Navigate to="/dashboard" replace />
                        : <Login />
                }
            />

            <Route
                path="/register"
                element={
                    isAuthenticated
                        ? <Navigate to="/dashboard" replace />
                        : <Register />
                }
            />

            <Route
                path="/dashboard"
                element={
                    isAuthenticated
                        ? <Dashboard />
                        : <Navigate to="/login" replace />
                }
            />

            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />
        </Routes>
    )
}

export default AppRoutes