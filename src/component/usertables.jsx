import { useState } from "react";
import From from "./From";
import UserTable from "./UserTable";
import ThankYouCard from "./ThankYouCard";

export default function UserTables({
  open,
  onClose,
  showCard,
  onCloseCard,
  users,
  setUsers,
  onDone,
}) {
  return (
    <>
      <From open={open} onClose={onClose} onDone={onDone} />

      {showCard && <ThankYouCard onClose={onCloseCard} />}

      <UserTable users={users} />
    </>
  );
}
