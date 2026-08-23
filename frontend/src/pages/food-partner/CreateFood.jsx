import React from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import axios from "axios";

const CreateFood = () => {
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const name = e.target.foodName.value.trim();
        const description = e.target.description.value.trim();
        const foodUrl = e.target.foodUrl.value.trim();
        const videoFile = e.target.video.files[0];

        if (!videoFile) {
            alert("Please select a video file");
            return;
        }

        const formData = new FormData();
        formData.append("name", name);
        formData.append("description", description);
        formData.append("foodUrl", foodUrl);
        formData.append("video", videoFile);

        try {
            const response = await axios.post(
                "/api/food/",
                formData,
                { 
                    withCredentials: true,
                }
            );

            console.log(response.data);
            alert("Food Item Added successfully! Add Another");
            
            navigate("/create-food");
        } catch (error) {
            console.error("Error creating food:", error);
            alert("Failed to create food listing. Please try again.");
        }
    };

    return (
        <AuthLayout>
            <div className="auth-header">
                <h1>Add New Food Item</h1>
                <p>Showcase your delicious food to customers</p>
            </div>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                    <label htmlFor="foodName" className="form-label">Food Name</label>
                    <input
                        type="text"
                        id="foodName"
                        className="form-input"
                        placeholder="e.g., Margherita Pizza, Burger, Pasta"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="description" className="form-label">Description</label>
                    <textarea
                        id="description"
                        className="form-input"
                        placeholder="Describe your food item (ingredients, taste, special features)"
                        rows="4"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="foodUrl" className="form-label">Food URL</label>
                    <input
                        type="url"
                        id="foodUrl"
                        className="form-input"
                        placeholder="https://www.yourrestaurant.com/order/margherita-pizza"
                    />
                    <p className="helper-text">Link where customers can order this item (optional)</p>
                </div>

                <div className="form-group">
                    <label htmlFor="video" className="form-label">Video File</label>
                    <input
                        type="file"
                        id="video"
                        className="form-input"
                        accept="video/*"
                        required
                    />
                    <p className="helper-text">Upload a short video showcasing your food (MP4, WebM, etc.)</p>
                </div>

                <button type="submit" className="btn btn-primary">
                    Create Food Listing
                </button>
            </form>

            <div className="auth-footer">
                Go back to home page? <a href="/">Home</a>
            </div>
        </AuthLayout>
    );
};

export default CreateFood;