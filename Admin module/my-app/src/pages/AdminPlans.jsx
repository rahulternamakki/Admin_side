import { useEffect, useState } from "react";
import axios from "axios";
import { PlusCircle, Pencil, Trash2 } from "lucide-react";

const API_URL = "http://localhost:3001/api/plans";

export default function AdminPlans() {
  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    duration: "",
    features: "",
  });

  const [editingId, setEditingId] = useState(null);

  const fetchPlans = async () => {
    try {
      const res = await axios.get(`${API_URL}/all`);
      setPlans(res.data);
    } catch (err) {
      console.error("Failed to fetch plans", err);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name: form.name,
      price: Number(form.price),
      duration: form.duration,
      features: form.features.split(",").map((f) => f.trim()),
    };

    try {
      if (editingId) {
        await axios.put(`${API_URL}/update/${editingId}`, data);
        alert("Plan updated");
      } else {
        await axios.post(`${API_URL}/add`, data);
        alert("Plan added");
      }

      setForm({ name: "", price: "", duration: "", features: "" });
      setEditingId(null);
      fetchPlans();
    } catch (err) {
      console.error("Failed", err);
      alert("Error saving plan");
    }
  };

  const deletePlan = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await axios.delete(`${API_URL}/delete/${id}`);
      fetchPlans();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const editPlan = (plan) => {
    setForm({
      name: plan.name,
      price: plan.price,
      duration: plan.duration,
      features: plan.features.join(", "),
    });
    setEditingId(plan._id);
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-10">

      {/* Header */}
      <h1 className="text-3xl font-bold text-black mb-10">
        Manage Subscription Plans
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-300 rounded-2xl p-8 w-full max-w-lg shadow-lg text-black"
      >
        <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-black">
          <PlusCircle className="text-black" />
          {editingId ? "Update Existing Plan" : "Add New Plan"}
        </h2>

        <div className="space-y-4">
          <input
            name="name"
            placeholder="Enter plan name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-white border border-gray-400 rounded-xl text-black placeholder-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />

          <input
            name="price"
            type="number"
            placeholder="Enter price"
            value={form.price}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-white border border-gray-400 rounded-xl text-black placeholder-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />

          <input
            name="duration"
            placeholder="Enter duration (ex: 1 month)"
            value={form.duration}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-white border border-gray-400 rounded-xl text-black placeholder-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
            required
          />

          <input
            name="features"
            placeholder="Features (comma separated)"
            value={form.features}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-white border border-gray-400 rounded-xl text-black placeholder-gray-600 focus:ring-2 focus:ring-blue-400 outline-none"
          />

          <button
            type="submit"
            className="w-full py-3 bg-blue-300 hover:bg-blue-400 text-black rounded-xl font-semibold transition"
          >
            {editingId ? "Update Plan" : "Add Plan"}
          </button>
        </div>
      </form>

      {/* Plans List */}
      <h2 className="text-2xl font-semibold text-black mt-12 mb-4">
        Available Plans
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {plans.map((plan) => (
          <div
            key={plan._id}
            className="bg-white border border-gray-300 rounded-2xl p-6 shadow-lg text-black"
          >
            <h3 className="text-xl font-bold text-black">{plan.name}</h3>
            <p className="text-black mt-2">₹ {plan.price}</p>
            <p className="text-black">{plan.duration}</p>

            <p className="mt-3 text-black">
              <span className="font-semibold">Features:</span> {plan.features.join(", ")}
            </p>

            <div className="flex gap-4 mt-5">
              <button
                onClick={() => editPlan(plan)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-200 hover:bg-blue-300 border border-gray-400 text-black rounded-xl transition"
              >
                <Pencil size={16} /> Edit
              </button>

              <button
                onClick={() => deletePlan(plan._id)}
                className="flex items-center gap-2 px-4 py-2 bg-red-200 hover:bg-red-300 border border-gray-400 text-black rounded-xl transition"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {plans.length === 0 && (
        <p className="text-black mt-4">No plans found.</p>
      )}
    </div>
  );
}
