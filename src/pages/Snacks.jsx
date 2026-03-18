import { useState } from "react";
import { useApp } from "../context/AppContext";
import SnackCard from "../components/snack/SnackCard";
import OrderModal from "../components/order/OrderModal";

const Snacks = () => {
    const { snacks, loading } = useApp();
    const [selectedSnack, setSelectedSnack] = useState(null);

    if (loading) return <p>Loading...</p>;

    if (!snacks) return <p>No snacks available</p>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Snacks</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {snacks.map((snack) => (
                    <SnackCard
                        key={snack.id}
                        snack={snack}
                        onOrder={setSelectedSnack}
                    />
                ))}
            </div>

            {/* Modal */}
            {selectedSnack && (
                <OrderModal
                    snack={selectedSnack}
                    onClose={() => setSelectedSnack(null)}
                />
            )}
        </div>
    );
};

export default Snacks;