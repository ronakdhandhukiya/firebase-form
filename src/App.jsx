
import React, { useEffect, useState } from "react";
import { app } from "./firebase";
import { getDatabase, ref, push, set, onValue, remove, update, } from "firebase/database";

const App = () => {
  const database = getDatabase(app);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    phone: "",
    city: "",
  });

  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Create & Update
  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.address ||
      !formData.password ||
      !formData.phone ||
      !formData.city
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      update(ref(database, `users/${editId}`), formData);

      setEditId(null);
      alert("Data Updated Successfully");
    } else {
      const userRef = push(ref(database, "users"));

      set(userRef, formData);

      alert("Data Added Successfully");
    }

    setFormData({
      name: "",
      email: "",
      address: "",
      password: "",
      phone: "",
      city: "",
    });
  };

  // Read Data
  useEffect(() => {
    const usersRef = ref(database, "users");

    onValue(usersRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const userArray = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));

        setUsers(userArray);
      } else {
        setUsers([]);
      }
    });
  }, []);

  // Delete
  const handleDelete = (id) => {
    remove(ref(database, `users/${id}`));
    alert("Data Deleted");
  };

  // Edit
  const handleEdit = (user) => {
    setFormData({
      name: user.name,
      email: user.email,
      address: user.address,
      password: user.password,
      phone: user.phone,
      city: user.city,
    });

    setEditId(user.id);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
          Firebase CRUD Project
        </h1>

        <div className="bg-white shadow-lg rounded-xl p-6 mb-10">
          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-4">

              <div>
                <label className="font-medium">Name</label>
                <input type="text"
                  name="name" placeholder="Enter Name" value={formData.name} onChange={handleChange} className="w-full border p-3 rounded mt-1"
                />
              </div>

              <div>
                <label className="font-medium">Email</label>
                <input type="email" name="email"
                  placeholder="Enter Email"
                  value={formData.email} onChange={handleChange} className="w-full border p-3 rounded mt-1" />
              </div>


              <div>
                <label className="font-medium">Phone</label>
                <input type="text"  name="phone" placeholder="Enter Phone Number"value={formData.phone}
                  onChange={handleChange} className="w-full border p-3 rounded mt-1" />
              </div>


              <div>
                <label className="font-medium">City</label>
                <input type="text"
                  name="city" placeholder="Enter City"
                  value={formData.city} onChange={handleChange}
                  className="w-full border p-3 rounded mt-1"
                />
              </div>

              <div className="md:col-span-2">
                <label className="font-medium">Address</label>
                <input type="text"
                  name="address" placeholder="Enter Address"
                  value={formData.address} onChange={handleChange} className="w-full border p-3 rounded mt-1"
                />
              </div>

              <div className="md:col-span-2">
                <label className="font-medium">Password</label>
                <input
                  type="password" name="password" placeholder="Enter Password" value={formData.password}
                  onChange={handleChange} className="w-full border p-3 rounded mt-1"
                />
              </div>
            </div>

            <button
              type="submit"
              className={`mt-5 px-5 py-3 rounded text-white font-semibold ${editId ? "bg-green-600" : "bg-blue-600"}`} >
              {editId ? "Update User" : "Add User"}
            </button>
          </form>
        </div>


        <div className="bg-white shadow-lg rounded-xl p-5 overflow-x-auto">
          <h2 className="text-2xl font-bold mb-4 text-center"> User Records</h2>

          <table className="w-full border-collapse border">
            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Email</th>
                <th className="p-3 border">Phone</th>
                <th className="p-3 border">City</th>
                <th className="p-3 border">Address</th>
                <th className="p-3 border">Password</th>
                <th className="p-3 border">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr
                    key={user.id}
                    className="text-center hover:bg-gray-100">
                    <td className="p-3 border">{user.name}</td>
                    <td className="p-3 border">{user.email}</td>
                    <td className="p-3 border">{user.phone}</td>
                    <td className="p-3 border">{user.city}</td>
                    <td className="p-3 border">{user.address}</td>
                    <td className="p-3 border">{user.password}</td>

                    <td className="p-3 border">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(user)}
                          className="bg-green-500 text-white px-3 py-1 rounded">Edit</button>

                        <button
                          onClick={() => handleDelete(user.id)} className="bg-red-500 text-white px-3 py-1 rounded"> Delete</button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : ( <tr>
                  <td colSpan="7" className="text-center p-5 text-gray-500">
                    No Data Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default App;