import PasswordItem from "./PasswordItem";

const PasswordList = ({ passwords,onDeletePassword }) => {
  if (passwords.length === 0) {
    return <h4 className="mt-3 text-center">No Passwords Added</h4>;
  }

  return (
    <div className="mt-4">
      <h3>All Passwords</h3>

      {passwords.map((item) => (
  <PasswordItem
    key={item.id}
    password={item}
    onDeletePassword={onDeletePassword}
  />
))}
    </div>
  );
};

export default PasswordList;