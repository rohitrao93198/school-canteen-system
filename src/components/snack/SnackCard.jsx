const SnackCard = ({ snack, onOrder }) => {
    return (
        <div className="bg-white shadow rounded p-4">
            <h2 className="text-lg font-bold">{snack.name}</h2>
            <p className="text-gray-600">₹{snack.price}</p>
            <p className="text-sm">Orders: {snack.ordersCount}</p>

            <button
                onClick={() => onOrder(snack)}
                className="mt-3 bg-blue-500 text-white px-3 py-1 rounded"
            >
                Order
            </button>
        </div>
    );
};

export default SnackCard;