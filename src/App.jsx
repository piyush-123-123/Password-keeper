import React, { useState } from "react";
import { Container, Navbar, Button } from "react-bootstrap";
import Passwordform from "./components/Passwordform";
import PasswordList from "./components/PasswordList";



const App = () => {
 
const [passwords,setPasswords]=useState([]);

  const addingPasswordHandler = (passwordData) => {
  setPasswords((prevState) => {
    return [...prevState, passwordData];
  });
};
const deletePasswordHandler = (id) => {
  setPasswords((prevPasswords) =>
    prevPasswords.filter((item) => item.id !== id)
  );
};
  console.log(passwords);
  return (
    <>
      <Navbar bg="light">
        <Container>
          <Navbar.Brand>Password Keeper</Navbar.Brand>
        </Container>
      </Navbar>

      <Container className="mt-4">
      
      <Passwordform onAddPassword={addingPasswordHandler} />
      <PasswordList passwords={passwords}  onDeletePassword={deletePasswordHandler}/>
      </Container>
    </>
  );
};

export default App;