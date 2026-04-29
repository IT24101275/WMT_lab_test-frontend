import { useState } from "react";

function ItemForm({ initialValues, onSubmit, submitText }) {
  const sampleItems = [
    {
      name: "Wireless Headphones",
      category: "Electronics",
      price: "149.99",
      description: "High-quality wireless headphones with noise cancellation.",
      imageUrl: "https://via.placeholder.com/400x220?text=Headphones"
    },
    {
      name: "Coffee Maker",
      category: "Appliances",
      price: "79.99",
      description: "Automatic drip coffee maker with programmable timer.",
      imageUrl: "https://via.placeholder.com/400x220?text=Coffee+Maker"
    },
    {
      name: "Yoga Mat",
      category: "Sports",
      price: "29.99",
      description: "Non-slip yoga mat perfect for home workouts.",
      imageUrl: "https://via.placeholder.com/400x220?text=Yoga+Mat"
    }
  ];

  const getRandomSample = () => sampleItems[Math.floor(Math.random() * sampleItems.length)];

  const [formData, setFormData] = useState(
    initialValues || getRandomSample()
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      price: Number(formData.price),
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>{submitText}</h2>

      <label>Item Name</label>
      <input name="name" value={formData.name} onChange={handleChange} required />

      <label>Category</label>
      <input name="category" value={formData.category} onChange={handleChange} required />

      <label>Price</label>
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        rows="4"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <label>Image URL</label>
      <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} />

      <button className="btn primary" type="submit">{submitText}</button>
    </form>
  );
}

export default ItemForm;