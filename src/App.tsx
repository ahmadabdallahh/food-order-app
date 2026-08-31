// NOTE: App Component

import Cards from "./components/Cards"
import { MealsProvider } from "./context/MealsConext"

const App = () => {
    return (
        <>
            <MealsProvider>
                <Cards />
            </MealsProvider>
        </>
    )
}

export default App
