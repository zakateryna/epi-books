import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BooksProvider } from "./context/BooksContext";
import MainLayout from "./layout/MainLayout";
import Homepage from "./pages/Homepage";
import BookPage from "./pages/BookPage";
import BookDetails from "./pages/BookDetails"; 
import "./global.css";

const App = () => {
  return (
    <BooksProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Homepage />} />

            <Route path="/book/:asin" element={<BookPage />} />

            <Route path="/details/:asin" element={<BookDetails />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </BooksProvider>
  );
};

export default App;
