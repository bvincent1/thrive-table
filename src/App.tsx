import moment from "moment";

import UsersTable from "./components/UsersTable";
import type { User } from "./libs/types";
import users from "./assets/fake_data.json";

const initialData: User[] = users.map((u) => ({
  ...u,
  registered: moment(u.registered).toDate(),
}));

import "./App.css";

function App() {
  return (
    <>
      <UsersTable users={initialData} />
    </>
  );
}

export default App;
