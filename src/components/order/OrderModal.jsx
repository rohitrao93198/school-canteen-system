import { useForm } from "react-hook-form";
import {
    createOrder,
    updateSnack,
    updateStudent,
} from "../../services/api";
import { useApp } from "../../context/AppContext";

const OrderModal = ({ snack, onClose }) => {
    const { students, fetchData } = useApp();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        try {
            console.log("Form Data:", data);
            console.log("Students:", students);

            const selectedStudent = students.find(
                (s) => s.id == data.studentId
            );

            if (!selectedStudent) {
                alert("Please select a valid student!");
                return;
            }

            const quantity = Number(data.quantity);

            if (quantity < 1 || quantity > 5) {
                alert("Quantity must be between 1 and 5");
                return;
            }

            const payableAmount = snack.price * quantity;

            await createOrder({
                snackId: snack.id,
                snackName: snack.name,
                studentId: selectedStudent.id,
                studentName: selectedStudent.name,
                quantity,
                amount: payableAmount,
            });

            await updateSnack(snack.id, {
                ...snack,
                ordersCount: snack.ordersCount + quantity,
            });

            await updateStudent(selectedStudent.id, {
                ...selectedStudent,
                totalSpent: selectedStudent.totalSpent + payableAmount,
            });

            await fetchData();

            onClose();
        } catch (err) {
            console.error("Order Error:", err);
            alert("Something went wrong!");
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
            <div className="bg-white p-6 rounded w-80 shadow-lg">
                <h2 className="text-lg font-bold mb-4">
                    Order {snack.name}
                </h2>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">

                    {/* Student Dropdown */}
                    <select
                        {...register("studentId", { required: true })}
                        className="w-full border p-2 rounded"
                    >
                        <option value="">Select Student</option>
                        {students.map((s) => (
                            <option key={s.id} value={s.id}>
                                {s.name}
                            </option>
                        ))}
                    </select>
                    {errors.studentId && (
                        <p className="text-red-500 text-sm">Student is required</p>
                    )}

                    {/* Quantity */}
                    <input
                        type="number"
                        min="1"
                        max="5"
                        {...register("quantity", { required: true })}
                        placeholder="Quantity (1-5)"
                        className="w-full border p-2 rounded"
                    />
                    {errors.quantity && (
                        <p className="text-red-500 text-sm">Quantity is required</p>
                    )}

                    {/* Buttons */}
                    <div className="flex justify-between mt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-gray-400 px-3 py-1 rounded text-white"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-3 py-1 rounded"
                        >
                            Order
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default OrderModal;