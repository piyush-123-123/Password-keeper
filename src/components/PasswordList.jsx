import PasswordItem from "./PasswordItem";

const PasswordList = (props) => {
  if (props.passwords.length === 0) {
    return <h4 className="mt-3 text-center">No Passwords Added</h4>;
  }

  return (
    <div className="mt-4">
      <h3>All Passwords</h3>

      {props.passwords.map((item) => (
  <PasswordItem
    key={item.id}
    passwords={item}
    onDeletePassword={props.onDeletePassword}
    onEditPassword={props.onEditPassword}
  />
))}
    </div>
  );
};

export default PasswordList;