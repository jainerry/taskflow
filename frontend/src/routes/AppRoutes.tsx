import {
    Routes,
    Route,
    Navigate,
} from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'

import ProtectedRoute from './ProtectedRoute'
import GuestRoute from './GuestRoute'

import Login from '../pages/Login'
import Register from '../pages/Register'
import Dashboard from '../pages/Dashboard'

function AppRoutes() {
    const { user, isAuthenticated } = useAuth()

    return (
        <Routes>
            {/* Default route */}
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

            {/* Guest-only routes */}
            <Route element={<GuestRoute />}>
                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />
            </Route>

            {/* Authenticated routes */}
            <Route element={<ProtectedRoute />}>
                <Route
                    path="/dashboard"
                    element={
                        <Dashboard key={user?.id} />
                    }
                />
            </Route>

            {/* Unknown routes */}
            <Route
                path="*"
                element={<Navigate to="/" replace />}
            />
        </Routes>
    )
}

export default AppRoutes