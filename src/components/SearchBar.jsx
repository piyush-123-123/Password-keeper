import { Form } from "react-bootstrap";

const SearchBar = (props) => {
  return (
    <Form.Group className="my-3">
      <Form.Control
        type="text"
        placeholder="Search by title..."
        value={props.search}
        onChange={(e) => props.setSearch(e.target.value)}
      />
    </Form.Group>
  );
};

export default SearchBar;