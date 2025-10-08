// RecipeForm.jsx
import { useContext, useEffect, useState } from "react";

import {  toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";
import "./Add.css"
import App_Context from "../../../Context/App_Context";

const Add = () => {
  const navigate = useNavigate();
  const {addRecipe} = useContext(App_Context);
  const [previewimgUrl, setPreviewimgUrl] = useState(null);
  const [formData, setFormData] = useState({
    title: "mahesh",
    instructions: "kose",
    details:"yummy",
    ingredients: [{ name: "aalu", qty: "3kg" },{ name: "gobhi", qty: "3kg" }],
    imgUrl: null,
    macros: {
      carbohydrates: "23",
      protein: "23",
      fats: "23",
    },
    calories: "2131",
    price:"65",
  });

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  const handleIngredientChange = (index, field, value) => {
    const updated = [...formData.ingredients];
    updated[index][field] = value;
    setFormData({ ...formData, ingredients: updated });
  };

  const addIngredient = () => {
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, { name: "", qty: "" }],
    });
  };

  const removeIngredient = (index) => {
    const updated = formData.ingredients.filter((_, i) => i !== index);
    setFormData({ ...formData, ingredients: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = new FormData();
    payload.append("title", formData.title);
    payload.append("details", formData.details);
    payload.append("instructions", formData.instructions);
    payload.append("calories", formData.calories);
    payload.append("price", formData.price);
    payload.append("imgUrl", formData.imgUrl); // file input

    // Append macros as JSON string
     payload.append("macros", JSON.stringify(formData.macros));

    // Append ingredients as JSON string
    payload.append("ingredients", JSON.stringify(formData.ingredients));

    const res = await addRecipe(payload);
    if (res?.data?.success) {
      toast.success(res.data.message);
      navigate('/meals/list');
    }else{
      toast.error(res?.response?.data?.message);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setFormData({ ...formData, imgUrl: file });
      setPreviewimgUrl(reader.result);
    };
  };

  return (
    <><div className="container-add-recipe">
   <form onSubmit={handleSubmit} className="add-recipe-form">
  <div className="form-items">

    
    <label htmlFor="image">
      <div className="food-img">
       <img src={previewimgUrl || "/default-image.png"} alt={previewimgUrl} />
       </div></label>
    <input
      id="image"
      type="file"
      accept="image/*"
      onChange={handleFileChange}
      required
    />
  </div>
  <div className="form-items">
    <label htmlFor="title">Title</label>
    <input
      id="title"
      type="text"
      placeholder="Title"
      value={formData.title}
      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
      required
    />
  </div>
  <div className="form-items">
    <label htmlFor="details">details</label>
    <input
      id="details"
      type="text"
      placeholder="details"
      value={formData.details}
      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
      required
    />
  </div>

  <div className="form-items">
    <label htmlFor="instructions">Instructions</label>
    <textarea
      id="instructions"
      placeholder="Instructions"
      value={formData.instructions}
      onChange={(e) =>
        setFormData({ ...formData, instructions: e.target.value })
      }
      required
    />
  </div>

  <div className="form-items">
    <h4>Ingredients</h4>
    {formData.ingredients.map((ing, index) => (
      <div key={index}>
        <label htmlFor={`ingredient-name-${index}`}>Name</label>
        <input
          id={`ingredient-name-${index}`}
          type="text"
          placeholder="Name"
          value={ing.name}
          onChange={(e) =>
            handleIngredientChange(index, "name", e.target.value)
          }
          required
        />
        <label htmlFor={`ingredient-qty-${index}`}>Quantity</label>
        <input
          id={`ingredient-qty-${index}`}
          type="text"
          placeholder="Quantity"
          value={ing.qty}
          onChange={(e) =>
            handleIngredientChange(index, "qty", e.target.value)
          }
          required
        />
        {index > 0 && (
          <button type="button" onClick={() => removeIngredient(index)}>
            Remove
          </button>
        )}
      </div>
    ))}
    <button type="button" onClick={addIngredient}>
      Add Ingredient
    </button>
  </div>

  

  <div className="form-items">
    <label htmlFor="carbs">Carbohydrates</label>
    <input
      id="carbs"
      type="text"
      placeholder="Carbs"
      value={formData.macros.carbohydrates}
      onChange={(e) =>
        setFormData({
          ...formData,
          macros: { ...formData.macros, carbohydrates: e.target.value },
        })
      }
    />
  </div>

  <div className="form-items">
    <label htmlFor="protein">Protein</label>
    <input
      id="protein"
      type="text"
      placeholder="Protein"
      value={formData.macros.protein}
      onChange={(e) =>
        setFormData({
          ...formData,
          macros: { ...formData.macros, protein: e.target.value },
        })
      }
    />
  </div>

  <div className="form-items">
    <label htmlFor="fats">Fats</label>
    <input
      id="fats"
      type="text"
      placeholder="Fats"
      value={formData.macros.fats}
      onChange={(e) =>
        setFormData({
          ...formData,
          macros: { ...formData.macros, fats: e.target.value },
        })
      }
    />
  </div>

  <div className="form-items">
    <label htmlFor="calories">Calories</label>
    <input
      id="calories"
      type="text"
      placeholder="Calories"
      value={formData.calories}
      onChange={(e) =>
        setFormData({ ...formData, calories: e.target.value })
      }
      required
    />
  </div>
  <div className="form-items">
    <label htmlFor="price">Price</label>
    <input
      id="price"
      type="text"
      placeholder="price"
      value={formData.price}
      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
      required
    />
  </div>

  <button type="submit" className="btn btn-success">Submit Recipe</button>
</form>
</div></>
  );
};

export default Add;
