import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const Students = () => {
    const { students } = useApp();
    const navigate = useNavigate();

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-xl font-bold">Students</h1>

                <button
                    onClick={() => navigate("/create-student")}
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    + Add Student
                </button>
            </div>

            <div className="grid gap-4">
                {students.map((s) => (
                    <div
                        key={s.id}
                        className="border p-4 rounded shadow flex justify-between items-center"
                    >
                        <div>
                            <h2 className="font-semibold">{s.name}</h2>
                            <p className="text-sm">Code: {s.referralCode}</p>
                            <p className="text-sm">Spent: ₹{s.totalSpent}</p>
                        </div>

                        <button
                            onClick={() => navigate(`/students/${s.id}`)}
                            className="bg-green-500 text-white px-3 py-1 rounded"
                        >
                            View
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Students;