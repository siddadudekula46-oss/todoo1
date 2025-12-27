import React from "react";
function Login() {
  const [name, setName] = React.useState("");
  const [password, setPassword] = React.useState("");

  const user = (e) => {
    e.preventDefault();

    const userData = {
      name: name,
      password: password,
    };

    localStorage.setItem("user", JSON.stringify(userData));
    alert("login successful");
    setName("");
    setPassword("");
  };

  const fetchUser = () => {
    const constUser = JSON.parse(localStorage.getItem("user"));

    if (constUser) {
      console.log("user logged in:", constUser.name);
      console.log("password:", constUser.password);

      alert(
        ` stored user Name : ${constUser.name}\n stored password : ${constUser.password}`
      );
    } else {
      alert("no user logged in");
    }
  };

  return (
    <form onSubmit={user}>
      <h1>login page</h1>

      <input
        type="text"
        value={name}
        placeholder="enter username"
        onChange={(e) => {
          setName(e.target.value);
        }}
      />
      <br />

      <input
        type="password"
        value={password}
        placeholder="enter password"
        onChange={(e) => {
          setPassword(e.target.value);
        }}
      />
      <br />

      <button type="submit">submit</button>
      <button type="button" onClick={fetchUser}>
        fetch user
        </button>
    </form>
  );
}

export default Login;