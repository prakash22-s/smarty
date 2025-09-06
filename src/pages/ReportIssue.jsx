import { useEffect, useState } from "react";
import api from "../services/api";

export default function ReportIssue() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Road",
    latitude: "",
    longitude: ""
  });
  const [image, setImage] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  // Get user's location (optional)
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setForm((f) => ({
            ...f,
            latitude: pos.coords.latitude.toFixed(6),
            longitude: pos.coords.longitude.toFixed(6)
          }));
        },
        () => {} // ignore errors silently
      );
    }
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");

    try {
      // If you later configure Cloudinary, upload image first and get a URL
      let imageUrl = "";
      if (image) {
        // Placeholder: send as multipart to your backend /issues (backend should handle upload)
      }

      const payload = { ...form, imageUrl };
      // Adjust endpoint when backend is ready
      // await api.post("/issues", payload);
      console.log("Submitting payload:", payload);

      setMessage("Issue submitted (demo). Connect backend to persist.");
      setForm({
        title: "",
        description: "",
        category: "Road",
        latitude: form.latitude,
        longitude: form.longitude
      });
      setImage(null);
    } catch (err) {
      setMessage("Failed to submit. Check console / backend.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2>Report an Issue</h2>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12, maxWidth: 520 }}>
        <label>
          Title
          <input name="title" value={form.title} onChange={onChange} required />
        </label>

        <label>
          Description
          <textarea name="description" value={form.description} onChange={onChange} rows={4} />
        </label>

        <label>
          Category
          <select name="category" value={form.category} onChange={onChange}>
            <option>Road</option>
            <option>Garbage</option>
            <option>Streetlight</option>
            <option>Water</option>
            <option>Other</option>
          </select>
        </label>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          <label>
            Latitude
            <input name="latitude" value={form.latitude} onChange={onChange} />
          </label>
          <label>
            Longitude
            <input name="longitude" value={form.longitude} onChange={onChange} />
          </label>
        </div>

        <label>
          Image (optional)
          <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} />
        </label>

        <button disabled={submitting} type="submit">
          {submitting ? "Submitting..." : "Submit"}
        </button>

        {message && <p>{message}</p>}
      </form>
    </div>
  );
}
