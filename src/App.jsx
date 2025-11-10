import React, { useState } from "react";
import "./App.css";
import Navbar from "./component/Navbar.jsx";
import Footer from "./component/Footer.jsx";
import Organization from "./component/Organization.jsx";
import TransformPage from "./component/TransformPage.jsx";
import OrganizationPage from "./component/OrganizingPage.jsx";
import Testimonial from "./component/CustomerTestimonial.jsx";
import UserTables from "./component/usertables.jsx";
import Home from "./component/Home.jsx";

function App() {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [users, setUsers] = useState([
    {
      name: "John Doe",
      gender: "Male",
      language: "English",
      email: "johndow@gmail.com",
    },
    {
      name: "Jiva Dove",
      gender: "Female",
      language: "English, Hindi",
      email: "jiyadove@gmail.com",
    },
  ]);

  const handleAddUser = (newUser) => {
    setUsers([...users, newUser]);
    setOpen(false);
    setShowCard(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20">
        <Home onStart={() => setOpen(true)} />
        <Organization />
        <TransformPage />
        <Testimonial />
        <OrganizationPage />
        <UserTables
          open={open}
          onClose={() => setOpen(false)}
          showCard={showCard}
          onCloseCard={() => setShowCard(false)}
          users={users}
          setUsers={setUsers}
          onDone={handleAddUser}
        />
      </main>
      <Footer />
    </div>
  );
}

export default App;
