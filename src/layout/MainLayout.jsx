import { useContext } from "react";
import { BooksContext } from "../context/BooksContext";
import MyNav from "../components/navbar/MyNav";
import Footer from "../components/footer/Footer";

const MainLayout = ({ children, resetSelected, onSearchError }) => {
  const { theme } = useContext(BooksContext);

  return (
    <div className={theme}>
      <MyNav
        resetSelected={resetSelected}
        onSearchError={onSearchError}
      />
      
      <main className="container mt-4">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
