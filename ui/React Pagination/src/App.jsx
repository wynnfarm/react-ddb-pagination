import "./App.css";
import "./index.css";
import Table from "./components/table/table";

function App() {
  const columns = [
    { id: "name", label: "Name" },
    { id: "age", label: "Age" },
    { id: "email", label: "Email" },
  ];
  const data = [{ id: 1, name: "John Doe", age: 30, email: "john.doe@example.com" }];
  return (
    <div>
      <Table columns={columns} data={data} />
    </div>
  );
}

export default App;
