import { useState } from "react";
import { useDispatch } from "react-redux";
import { registerUser } from "../redux/slices/authSlice";

export default function Register() {
  const dispatch = useDispatch();
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (e) => {
    e.preventDefault();

    // Enviamos name, email, password al backend
    dispatch(registerUser({ name, email, password }));
  };

  return (
    <form 
      onSubmit={submit} 
      style={{ display: "flex", flexDirection: "column", width: "300px", gap: "10px" }}
    >
      <h2>Registro</h2>

      <input
        placeholder="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Crear cuenta</button>
    </form>
  );
}
