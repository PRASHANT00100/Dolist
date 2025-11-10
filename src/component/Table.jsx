import { useState } from "react";
import Home from "./Home";
import Form from "./From";
import UserTable from "./UserTable";
import ThankYouCard from "./ThankYouCard";

export default function usertables() {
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
    <>
      <Home onStart={() => setOpen(true)} />

      <Form open={open} onClose={() => setOpen(false)} onDone={handleAddUser} />

      {showCard && <ThankYouCard onClose={() => setShowCard(false)} />}

      <UserTable users={users} />
    </>
  );
}
