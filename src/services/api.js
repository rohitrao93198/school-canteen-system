import axios from "axios";

const BASE_URL = "http://localhost:3000";

export const getSnacks = () => fetch(`${BASE_URL}/snacks`).then(res => res.json());
export const getStudents = () => fetch(`${BASE_URL}/students`).then(res => res.json());
export const getOrders = () => fetch(`${BASE_URL}/orders`).then(res => res.json());

export const createOrder = (data) =>
    fetch(`${BASE_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

export const createStudent = (data) =>
    fetch(`${BASE_URL}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

export const updateSnack = (id, data) =>
    fetch(`${BASE_URL}/snacks/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });

export const updateStudent = (id, data) =>
    fetch(`${BASE_URL}/students/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });