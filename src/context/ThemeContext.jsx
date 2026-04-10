import { createContext, useContext } from "react"

const StateContext = createContext({
    currentUser: null,
    setUser: () => { },
})

export const ThemeContext = ({ children }) => {

    const [user, setUser] = useState({})

    // Check if user is authenticated on app load
    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const response = await axios.get('/api/user');
            setUser(response.data);
        } catch (error) {
            setUser(null);
        }
    };

    return (
        <StateContext.Provider value={{
            user,
            setUser
        }}>
            {children}
        </StateContext.Provider>
    )
}

export const useStateContext = () => useContext(StateContext)