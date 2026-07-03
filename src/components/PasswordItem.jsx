import { useState } from "react";
import { Card, Button, Row, Col } from "react-bootstrap";

const PasswordItem = (props) => {
  const [isEditing,setIsEditing]=useState(false);
  const [editedTitle,setEditedTitle]=useState(props.passwords.title);
  const [editedPassword, setEditedPassword] = useState(props.passwords.password);
  const saveHandler = () => {
  props.onEditPassword({
    ...props.passwords,
    title: editedTitle,
    password: editedPassword
  });

  setIsEditing(false);
};
  return (
    <Card style={{backgroundColor:"lightgray"}}>
        <Card.Body>
 <Row>
    <Col>
      {isEditing ? (
  <input
    type="text"
    value={editedTitle}
    onChange={(e)=>setEditedTitle(e.target.value)}
  /> 
    ) : (
   <Card.Title>{props.passwords.title}</Card.Title>
   )}
       </Col>
       <Col md={6}>
    {isEditing ? (
  <input
    type="text"
    value={editedPassword}
    onChange={(e) => setEditedPassword(e.target.value)}
  />
) : (
  <Card.Text>{props.passwords.password}</Card.Text>
)}
    </Col>
    <Col>
     {isEditing ? (
  <Button variant="success" size="sm" onClick={saveHandler}>
    Save
  </Button>
) : (
  <Button
    variant="warning"
    size="sm"
    className="me-2"
    onClick={() => setIsEditing(true)}
  >
    Edit
  </Button>
)}
      </Col>
      <Col>
       <Button
        variant="danger"
         size="sm"
        onClick={() => props.onDeletePassword(props.passwords.id)}
        >
       Delete
       </Button>
       </Col>
       </Row>
        </Card.Body>
        
      
      

     

    </Card>
  );
};

export default PasswordItem;