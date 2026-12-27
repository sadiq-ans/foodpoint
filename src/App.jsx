import { ProductProvider } from "./context/ProductContext"
import { CategoryProvider } from "./context/CategoryContext"
import AppRoutes from "./routes/AppRoutes"

function App() {
  return (
    <CategoryProvider>
      <ProductProvider>
        <AppRoutes />
      </ProductProvider>
    </CategoryProvider>
  )
}

export default App
