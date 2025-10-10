import React, { useContext, useState } from "react";
import "./EditRecipe.css";
import App_Context from "../../Context/App_Context";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
const EditRecipe = ({recipe}) => {
  const navigate = useNavigate();
  const {editRecipeById} = useContext(App_Context);
    const [imgPreview, setImgPreview] = useState(recipe.imgUrl?.url)
  const [data, setData] = useState({
    title: recipe.title,
    calories:recipe.calories,
    price: recipe.price,
    imgUrl: null,
    instructions: recipe.instructions,
    details:"",
    macros: {
      carbohydrates: recipe.macros?.carbohydrates,
      fats: recipe.macros?.fat,
      protein: recipe.macros?.protein,
    },
    ingredients: recipe.ingredients,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name in data.macros) {
      setData({...data,macros:{
        ...data.macros,[name]:value
      }});
      
    } else {
      setData({
        ...data,
        [name]: value,
      });
    }
  };

  const handleIngredientChange = (index, field, value) => {
    const updatedIngredients = [...data.ingredients];
    updatedIngredients[index][field] = value;
    setData({ ...data, ingredients: updatedIngredients });
  };

  const addIngredient = () => {
    setData({
      ...data,
      ingredients: [...data.ingredients, { name: "", qty: "" }],
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setData({ ...data, imgUrl: file });
    }

    setImgPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async(e,id) => {
    e.preventDefault();
    console.log("Submitted Recipe:", data);
    // You can send this data to your backend here
    const formData = new FormData();

    //append basic fields
    formData.append("title",data.title);
    formData.append("calories",data.calories);
    formData.append("price",data.price);
    formData.append("instructions",data.instructions);

    //append macros
    // formData.append("macros[carbohydrates]", data.macros.carbohydrates);
    // formData.append("macros[fats]", data.macros.fats);
    // formData.append("macros[protien]", data.macros.protein);
    formData.append("macros",JSON.stringify(data.macros));
    //append ingredients
    formData.append("ingredients",JSON.stringify(data.ingredients));
    //append file
    if (data.imgUrl) {
      
      formData.append("imgUrl",data.imgUrl)
    }
    const res = await editRecipeById(id,formData);
    if (res?.data?.success) {
      toast.success(res.data.message);
      navigate('/meals/list');
    }else{
      toast.error(res?.response?.data?.message);
    }
  };

  return (
    <div className="edit-recipe-container">
      <h2>Edit Recipe</h2>
      <form onSubmit={(e)=>{handleSubmit(e,recipe._id)}} className="edit-recipe-form">
        <div className="input-img-lable">
         <label >
            <img src={imgPreview || "/default-image.png"} alt="preview" />
          <input type="file" accept="image/*" onChange={handleImageUpload} className="input-img"/>
        </label>
        </div>
        <label>
          Title:
          <input
            type="text"
            name="title"
            value={data.title}
            onChange={handleChange}
          />
        </label>
<label>
          Details:
          <input
            type="text"
            name="details"
            value={data.details}
            onChange={handleChange}
          />
        </label>
        <label>
          Calories:
          <input
            type="text"
            name="calories"
            value={data.calories}
            onChange={handleChange}
          />
        </label>

        <label>
          Price:
          <input
            type="number"
            name="price"
            value={data.price}
            onChange={handleChange}
          />
        </label>

        <label>
          Instructions:
          <textarea
            name="instructions"
            value={data.instructions}
            onChange={handleChange}
          />
        </label>

        <fieldset>
          <legend>Macros</legend>
          <label>
            Protein:
            <input
              type="text"
              name="protein"
              value={data.macros.protein}
              onChange={handleChange}
            />
          </label>
          <label>
            Carbohydrates:
            <input
              type="text"
              name="carbohydrates"
              value={data.macros.carbohydrates}
              onChange={handleChange}
            />
          </label>
          <label>
            Fats:
            <input
              type="text"
              name="fats"
              value={data.macros.fats}
              onChange={handleChange}
            />
          </label>
        </fieldset>

        <fieldset>
          <legend>Ingredients</legend>
          {data.ingredients?.map((ingredient, index) => (
            <div key={index} className="ingredient-row">
              <input
                type="text"
                placeholder="Name"
                value={ingredient.name}
                onChange={(e) =>
                  handleIngredientChange(index, "name", e.target.value)
                }
              />
              <input
                type="text"
                placeholder="Quantity"
                value={ingredient.qty}
                onChange={(e) =>
                  handleIngredientChange(index, "qty", e.target.value)
                }
              />
            </div>
          ))}
          <button type="button" onClick={addIngredient}>
            + Add Ingredient
          </button>
        </fieldset>

       

        <button type="submit">Save Recipe Changes</button>
      </form>
    </div>
  );
};

export default EditRecipe;
