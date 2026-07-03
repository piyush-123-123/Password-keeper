import React, { useState } from "react";
import { Container, Navbar, Button } from "react-bootstrap";
import Passwordform from "./components/Passwordform";
import PasswordList from "./components/PasswordList";
import SearchBar from "./components/SearchBar";


const App = () => {
 
const [passwords,setPasswords]=useState([]);

const editPasswordHandler = (updatedPassword) => {
  setPasswords((prevPasswords) =>
    prevPasswords.map((item) =>
      item.id === updatedPassword.id ? updatedPassword : item
    )
  );
};

  const addingPasswordHandler = (passwordData) => {
  setPasswords((prevState) => {
    return [...prevState, passwordData];
  });
};
const [search,setSearch]=useState("");

const deletePasswordHandler = (id) => {
  setPasswords((prevPasswords) =>
    prevPasswords.filter((item) => item.id !== id)
  );
};
const filteredPasswords=passwords.filter((item)=>item.title.toLowerCase().includes(search.toLowerCase()))

  console.log(passwords);
  return (
    <>
      <Navbar bg="primary" variant="dark" className="shadow-sm">
  <Container className="justify-content-center">
    <Navbar.Brand className="fw-bold fs-2">
      🔐 Password Keeper
    </Navbar.Brand>
  </Container>
</Navbar>

      <Container className="mt-4">
      
      <Passwordform onAddPassword={addingPasswordHandler} />
      <SearchBar search={search} setSearch={setSearch}/>
      <PasswordList passwords={filteredPasswords}  onDeletePassword={deletePasswordHandler} onEditPassword={editPasswordHandler}
/>
      
      </Container>
    </>
  );
};

export default App;