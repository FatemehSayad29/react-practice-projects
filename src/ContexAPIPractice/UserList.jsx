import { useContext } from "react";
import UserContext from "./UserContext";
import UserDetailes from "./UserDetails";

export default function UserList() {
  const userContext = useContext(UserContext);
  const users = userContext.users || [];
  return (
    <ul className="flex gap-5 p-5 flex-wrap">
      {users.map((user) => (
        <UserDetailes user={user} key={user.id} />
      ))}
    </ul>
  );
}
