import { useState } from "react";
import { Card, Form, Button, Row ,Col} from "react-bootstrap";

const PasswordForm = (props) => {
    const [title,setTitle]=useState("");
    const [password,setPassword]=useState("");


    const formSubmitHandler=(event)=>{
    event.preventDefault();
    const passwordData={
        id:Math.random().toString(),
        title:title,
        password:password
    }
    if(title.trim()=="" || password.trim()==""){
        return;
    }
    props.onAddPassword(passwordData);
    setTitle("");
    setPassword("");


    }
  return (
    <Card className="p-4 shadow-sm" style={{backgroundColor:"lightgray"}}>
      <h3 className="text-center mb-4">Add Password</h3>
      <Form onSubmit={formSubmitHandler}>
        <Row>
            <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label className="fw-bold">Title</Form.Label>
          <Form.Control
            type="text"
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            placeholder="Enter title"
          />
        </Form.Group>
         </Col>
         <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label className="fw-bold">Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />
        </Form.Group>
        </Col>

</Row>
        <div className="text-center">
          <Button variant="success" type="submit">
            Add Password
          </Button>
        </div>
      </Form>
    </Card>
  );
};

export default PasswordForm;