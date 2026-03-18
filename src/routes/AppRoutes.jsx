import { Routes, Route } from "react-router-dom";
import Snacks from "../pages/Snacks";
import Students from "../pages/Students";
import StudentDetail from "../pages/StudentDetail";
import CreateStudent from "../pages/CreateStudent";

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Snacks />} />
            <Route path="/students" element={<Students />} />
            <Route path="/students/:id" element={<StudentDetail />} />
            <Route path="/create-student" element={<CreateStudent />} />
        </Routes>
    );
};

export default AppRoutes;