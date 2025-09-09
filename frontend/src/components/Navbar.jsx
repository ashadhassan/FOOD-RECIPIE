
import React, { useState } from "react";
import Modal from "./Modal";
import InputForm from "./InputForm";
import { useNavigate } from "react-router-dom";

const Navbar = ({ isAuthenticated, setIsAuthenticated }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleProtectedClick = (path) => {
    if (isAuthenticated) {
      navigate(path);
    } else {
      setIsOpen(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("isAuthenticated");
    sessionStorage.removeItem("token");
    navigate("/");
  };

  return (
    <header className="bg-white shadow-md fixed w-full top-0 left-0 z-40">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Food Blog</h2>

        <nav>
          <ul className="flex space-x-6 text-gray-600 font-medium">
            <li className="hover:text-blue-500 cursor-pointer" onClick={() => navigate("/")}>
              Home
            </li>
            <li className="hover:text-blue-500 cursor-pointer" onClick={() => handleProtectedClick("/my-recipe")}>
              My Recipe
            </li>
            {/* <li className="hover:text-blue-500 cursor-pointer" onClick={() => handleProtectedClick("/favourites")}>
              Favourites
            </li> */}
            {!isAuthenticated ? (
              <li className="hover:text-blue-500 cursor-pointer" onClick={() => setIsOpen(true)}>
                Login
              </li>
            ) : (
              <li className="hover:text-red-500 cursor-pointer" onClick={handleLogout}>
                Logout
              </li>
            )}
          </ul>
        </nav>
      </div>

      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <InputForm
            onLoginSuccess={() => {
              setIsAuthenticated(true);
              sessionStorage.setItem("isAuthenticated", "true");
              const token = sessionStorage.getItem("token"); // ensure token exists
              if (!token) {
                console.error("Token missing after login!");
              }
              setIsOpen(false);
            }}
          />
        </Modal>
      )}
    </header>
  );
};

export default Navbar;



