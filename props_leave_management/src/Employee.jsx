function Employee(props) {
  return (
    <div>
      <h2>{props.name}</h2>
      <p>Available Leaves: {props.leaves}</p>
    </div>
  );
}

export default Employee;