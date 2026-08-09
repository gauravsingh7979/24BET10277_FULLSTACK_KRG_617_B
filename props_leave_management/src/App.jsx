import Employee from "./Employee";

function App() {
  return (
    <div>
      <h1>Leave Management</h1>

      <Employee name="Gaurav" leaves={10} />
      <Employee name="Rahul" leaves={5} />
      <Employee name="Aman" leaves={8} />
    </div>
  );
}

export default App;