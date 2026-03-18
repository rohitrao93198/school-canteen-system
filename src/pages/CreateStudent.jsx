import { useForm } from "react-hook-form";
import { createStudent } from "../services/api.js";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const CreateStudent = () => {
    const { fetchData } = useApp();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const generateReferralCode = () => {
        return "REF" + Math.floor(1000 + Math.random() * 9000);
    };

    const onSubmit = async (data) => {
        try {
            await createStudent({
                name: data.name,
                referralCode: generateReferralCode(),
                totalSpent: 0,
            });

            await fetchData();
            navigate("/students");
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="max-w-md mx-auto">
            <h1 className="text-xl font-bold mb-4">
                Create Student
            </h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">

                <input
                    type="text"
                    placeholder="Student Name"
                    {...register("name", { required: true })}
                    className="w-full border p-2 rounded"
                />
                {errors.name && (
                    <p className="text-red-500 text-sm">Name is required</p>
                )}

                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded w-full"
                >
                    Create
                </button>
            </form>
        </div>
    );
};

export default CreateStudent;