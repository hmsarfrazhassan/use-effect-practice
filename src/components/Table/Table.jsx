import { useEffect, useState } from "react";
import Button from "../Button/Button";
import Loading from "../Loading";
import "./table.css";

const Table = () => {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function getUsers() {
      setLoading(true);
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const data = await response.json();

        if (filter === "all") {
          setUsers(() => data);
        } else if (filter === "even") {
          const test = data.filter((user) => Number(user.id) % 2 === 0);
          setUsers(() => test);
        } else {
          const test = data.filter((user) => Number(user.id) % 2 !== 0);
          setUsers(() => test);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }
    getUsers();
    return () => {
      console.log("use-effect returned");
    };
  }, [filter]);
  return (
    <div>
      <div className="flex justify-start items-center gap-10">
        <Button
          title={"All"}
          variant={"secondary"}
          size={"sm"}
          type={"button"}
          onClick={() => setFilter("all")}
        />
        <Button
          title={"Even"}
          variant={"secondary"}
          size={"sm"}
          type={"button"}
          onClick={() => setFilter("even")}
        />
        <Button
          title={"Odd"}
          variant={"secondary"}
          size={"sm"}
          type={"button"}
          onClick={() => setFilter("odd")}
        />
      </div>
      {loading ? (
        <Loading />
      ) : (
        <table className="w-full text-left">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Username</th>
              <th>Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Table;
