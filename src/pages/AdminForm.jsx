import { useParams } from "react-router-dom";

export default function AdminForm() {
  const { id } = useParams();

  return (
    <div>
      <h1>Editando propiedad #{id}</h1>
    </div>
  );
}
