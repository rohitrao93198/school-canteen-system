import { useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { useState } from "react";
import OrderModal from "../components/order/OrderModal";

const StudentDetail = () => {
    const { id } = useParams();
    const { students, orders, snacks } = useApp();

    const [selectedSnack, setSelectedSnack] = useState(null);

    const student = students.find((s) => Number(s.id) === Number(id));

    const studentOrders = orders.filter(
        (o) => Number(o.studentId) === Number(id)
    );

    if (!student) return <p>Student not found</p>;

    return (
        <div>
            <h1 className="text-xl font-bold mb-4">
                {student.name}
            </h1>

            <p>Referral Code: {student.referralCode}</p>
            <p>Total Spent: ₹{student.totalSpent}</p>

            {/* Orders List */}
            <h2 className="mt-6 font-semibold">Orders</h2>

            <div className="space-y-3 mt-2">
                {studentOrders.map((o) => (
                    <div key={o.id} className="border p-3 rounded">
                        <p>Snack: {o.snackName}</p>
                        <p>Quantity: {o.quantity}</p>
                        <p>Amount: ₹{o.amount}</p>
                    </div>
                ))}
            </div>

            {/* Place Order */}
            <h2 className="mt-6 font-semibold">Order Snack</h2>

            <div className="grid grid-cols-2 gap-3 mt-2">
                {snacks.map((snack) => (
                    <button
                        key={snack.id}
                        onClick={() => setSelectedSnack(snack)}
                        className="border p-2 rounded hover:bg-gray-100"
                    >
                        {snack.name} - ₹{snack.price}
                    </button>
                ))}
            </div>

            {selectedSnack && (
                <OrderModal
                    snack={selectedSnack}
                    onClose={() => setSelectedSnack(null)}
                />
            )}
        </div>
    );
};

export default StudentDetail;