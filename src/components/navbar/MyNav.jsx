import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import logo from "./logo.png";
import SearchBar from "../searchBar/SearchBar";

import { useContext, useState } from "react";
import { BooksContext } from "../../context/BooksContext";
import { BsLightbulb, BsLightbulbFill } from "react-icons/bs";
import { NavLink } from "react-router-dom";

const MyNav = ({ resetSelected, onSearchError }) => {
  const { theme, toggleTheme } = useContext(BooksContext);


  const [navMessage, setNavMessage] = useState("");


  const triggerNotFound = () => {
    setNavMessage("Page not found");


    setTimeout(() => {
      setNavMessage("");
    }, 2000);
  };

  return (
    <>
      <Navbar className={`my-navbar ${theme}`} variant="dark" expand="lg">
        <Container>


          <Navbar.Brand as={NavLink} to="/">
            <img
              src={logo}
              alt="EpiBooks logo"
              style={{
                height: "50px",
                marginRight: "10px",
                userSelect: "none",
              }}
            />
          </Navbar.Brand>

          <div className="d-flex align-items-center d-lg-none">
            <Navbar.Toggle aria-controls="basic-navbar-nav" />

            <button className="lamp-button ms-2" onClick={toggleTheme}>
              {theme === "chalkboard" ? (
                <BsLightbulb size={22} />
              ) : (
                <BsLightbulbFill size={22} />
              )}
            </button>
          </div>

          <Navbar.Collapse id="basic-navbar-nav">

            <Nav className="me-auto">

              <Nav.Link as={NavLink} to="/" className="nav-big">
                Home
              </Nav.Link>

              <Nav.Link
                className="nav-big"
                onClick={triggerNotFound}
                style={{ cursor: "pointer" }}
              >
                About
              </Nav.Link>

              <Nav.Link
                className="nav-big"
                onClick={triggerNotFound}
                style={{ cursor: "pointer" }}
              >
                Browse
              </Nav.Link>

            </Nav>

            <SearchBar
              resetSelected={resetSelected}
              onSearchError={onSearchError}
            />

            <div className="d-none d-lg-block">
              <button className="lamp-button ms-3" onClick={toggleTheme}>
                {theme === "chalkboard" ? (
                  <BsLightbulb size={22} />
                ) : (
                  <BsLightbulbFill size={22} />
                )}
              </button>
            </div>

          </Navbar.Collapse>

        </Container>
      </Navbar>

      {navMessage && (
        <div className="text-center mt-2 text-danger fw-bold">
          {navMessage}
        </div>
      )}
    </>
  );
};

export default MyNav;

