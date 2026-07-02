import { Card, Button } from "react-bootstrap";

const PasswordItem = ({ password,onDeletePassword }) => {
  return (
    <Card className="p-3 mb-3">
      <h5>{password.title}</h5>
      <p>{password.password}</p>

      <Button variant="warning" size="sm" className="me-2">
        Edit
      </Button>

      <Button
  variant="danger"
  size="sm"
  onClick={() => onDeletePassword(password.id)}
>
  Delete
</Button>
    </Card>
  );
};

export default PasswordItem;