import React, { useEffect, useState } from "react";
import { getUsers, createUser } from "../services/userService";
import AdminNavbar from "./AdminNavbar";
import { getClinic } from "../services/clinicService";
import Page from "../components/Layout/Page";
import Card from "../components/UI/Card";
import Button from "../components/UI/Button";
import Input from "../components/UI/Input";
import Select from "../components/UI/Select";
import Table from "../components/UI/Table";

function Users() {
  const [users, setUsers] = useState([]);
  const [clinic, setClinic] = useState({});

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("doctor");

  useEffect(() => {
    loadUsers();
    loadClinic();
  }, []);

  const loadUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  const loadClinic = async () => {
    try {
      const res = await getClinic();
      setClinic(res.data || {});
    } catch (e) {
      // ignore
    }
  };

  const handleCreate = async () => {
    await createUser({
      name,
      email,
      password,
      role
    });

    loadUsers();

    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="ui-page">
      <AdminNavbar clinicName={clinic?.name || "My Clinic"} />

      <Page title="Users" subtitle="Create doctors, patients, and receptionists for your clinic.">
        <div className="ui-grid2">
          <Card paddedLg>
            <div className="ui-stack">
              <Input label="Name" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
              <Input label="Email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              <Input label="Password" placeholder="Temporary password" value={password} onChange={(e) => setPassword(e.target.value)} />

              <Select label="Role" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="doctor">Doctor</option>
                <option value="patient">Patient</option>
                <option value="receptionist">Receptionist</option>
              </Select>

              <Button variant="primary" onClick={handleCreate} disabled={!name || !email || !password}>
                Create User
              </Button>
            </div>
          </Card>

          <Card paddedLg>
            <h3 style={{ marginTop: 0, marginBottom: 12 }}>All Users</h3>
            <Table
              columns={[
                { key: "name", header: "Name" },
                { key: "email", header: "Email" },
                { key: "role", header: "Role", render: (u) => String(u.role || "").toLowerCase() }
              ]}
              rows={users}
              rowKey={(u) => u.id}
            />
          </Card>
        </div>
      </Page>
    </div>
  );
}

export default Users;