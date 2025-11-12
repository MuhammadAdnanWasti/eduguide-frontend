import { useState, useEffect, use } from 'react'
import { AuthContext } from '../context/AuthContext'

const useRole = () => {
    const { user, loading: authLoading } = use(AuthContext)
    const [role, setRole] = useState(null)
    const [roleLoading, setRoleLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchUserRole = async () => {
            if (!user?.email) {
                setRole(null)
                setRoleLoading(false)
                return
            }

            try {
                setRoleLoading(true)
                const response = await fetch(`http://localhost:3000/user/role/${user.email}`)
                
                if (!response.ok) {
                    throw new Error('Failed to fetch user role')
                }

                const data = await response.json()
                console.log('Fetched role data:', data)
                setRole(data.role)
                setError(null)
            } catch (err) {
                console.error('Error fetching user role:', err)
                setError(err.message)
                setRole(null)
            } finally {
                setRoleLoading(false)
            }
        }

        if (!authLoading && user) {
            fetchUserRole()
        } else if (!authLoading && !user) {
            setRole(null)
            setRoleLoading(false)
        }
    }, [user?.email, authLoading])

    return { role, loading: roleLoading || authLoading, error }
}

export default useRole
