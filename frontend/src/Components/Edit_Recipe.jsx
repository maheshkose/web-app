// Edit_Recipe.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import App_context from "../../Context/App_context";
import { useContext } from "react";
import '../Style/Edit_recipe.css'

const Edit_Recipe = () => {
  const { id } = useParams();
  const { recipe, setRecipe, getRecipeById } = useContext(App_context);
  const navigate = useNavigate();
  const [previewimgUrl, setPreviewimgUrl] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    instructions: "",
    ingredients: [],
    imgUrl: null,
    macros: { carbohydrates: "", protein: "", fats: "" },
    calories: "",
    price:""
  });

  useEffect(() => {
    getRecipeById(id);
  }, []);
  useEffect(() => {
    if (recipe) {
      setFormData({
        title: recipe.title,
        instructions: recipe.instructions,
        ingredients: recipe.ingredients,
        imgUrl: recipe.imgUrl.url,
        macros: recipe.macros,
        calories: recipe.calories,
        price:recipe.price
      });
      setPreviewimgUrl(recipe.imgUrl.url);
    }
  }, [recipe]);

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
    payload.append("instructions", formData.instructions);
    payload.append("calories", formData.calories);
    payload.append("price", formData.price);
    payload.append("imgUrl", formData.imgUrl); // file input

    // Append macros as JSON string
    payload.append("macros", JSON.stringify(formData.macros));

    // Append ingredients as JSON string
    payload.append("ingredients", JSON.stringify(formData.ingredients));

    try {
      const response = await axios.put(
        `http://localhost:3000/api/meals/recipe/edit/${id}`,
        payload,
        {
          withCredentials: true,
        }
      );
      toast.success(response.data.message);
      navigate(`/meals/recipedetails/${id}`);
    } catch (err) {
      console.error(err);
      toast.error(`"Error submitting recipe", ${err.response?.data?.message}`);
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
    <>
    <div className="container ">
      <h2>Edit Recipe</h2>
    <form onSubmit={handleSubmit} className="edit-recipe-form">

      <label>
    Upload Image
    <img src={previewimgUrl} alt="" />
    <input
      type="file"
      accept="image/*"
      onChange={handleFileChange}
      required
    />
  </label>
  <label>
    Title
    <input
      type="text"
      placeholder="Title"
      value={formData.title}
      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
      required
    />
  </label>

  <label>
    Instructions
    <textarea
      placeholder="Instructions"
      value={formData.instructions}
      onChange={(e) =>
        setFormData({ ...formData, instructions: e.target.value })
      }
      required
    />
  </label>

  <h4>Ingredients</h4>
  {formData.ingredients?.map((ing, index) => (
    <div key={index}>
      <label>
        Name
        <input
          type="text"
          placeholder="Name"
          value={ing.name}
          onChange={(e) =>
            handleIngredientChange(index, "name", e.target.value)
          }
          required
        />
      </label>

      <label>
        Quantity
        <input
          type="text"
          placeholder="Quantity"
          value={ing.qty}
          onChange={(e) =>
            handleIngredientChange(index, "qty", e.target.value)
          }
          required
        />
      </label>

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

  

  <label>
    Carbohydrates (g)
    <input
      type="text"
      placeholder="Carbs"
      value={formData.macros?.carbohydrates}
      onChange={(e) =>
        setFormData({
          ...formData,
          macros: { ...formData.macros, carbohydrates: e.target.value },
        })
      }
    />
  </label>

  <label>
    Protein (g)
    <input
      type="text"
      placeholder="Protein"
      value={formData.macros?.protein}
      onChange={(e) =>
        setFormData({
          ...formData,
          macros: { ...formData.macros, protein: e.target.value },
        })
      }
    />
  </label>

  <label>
    Fats (g)
    <input
      type="text"
      placeholder="Fats"
      value={formData.macros?.fats}
      onChange={(e) =>
        setFormData({
          ...formData,
          macros: { ...formData.macros, fats: e.target.value },
        })
      }
    />
  </label>

  <label>
    Calories
    <input
      type="text"
      placeholder="Calories"
      value={formData.calories}
      onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
      required
    />
  </label>
    <label>
    Price
    <input
      type="text"
      placeholder="price"
      value={formData.price}
      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
      required
    />
  </label>

  <button type="submit">Submit Recipe</button>
</form>
</div>
</>
  );
};

export default Edit_Recipe;
