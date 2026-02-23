const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let students = [
    { id: 1, name: "Alice", age: 21, course: "Math" },
    { id: 2, name: "Bob", age: 22, course: "Physics" },
];

let nextId = 3;

app.get("/students", (req, res) => {
    res.json(students);
});

app.get("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find((s) => s.id === id);

    if (!student) {
        return res.status(404).json({ message: `Student with ID ${id} not found` });
    }

    res.json(student);
});

app.post("/students", (req, res) => {
    const { name, age, course } = req.body;

    if (!name || !age || !course) {
        return res
            .status(400)
            .json({ message: "All fields (name, age, course) are required" });
    }

    const newStudent = { id: nextId++, name, age, course };
    students.push(newStudent);

    res.status(201).json({
        message: "Student created successfully",
        student: newStudent,
    });
});

app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
        return res.status(404).json({ message: `Student with ID ${id} not found` });
    }

    const { name, age, course } = req.body;

    if (name) students[index].name = name;
    if (age) students[index].age = age;
    if (course) students[index].course = course;

    res.json({
        message: "Student updated successfully",
        student: students[index],
    });
});

app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
        return res.status(404).json({ message: `Student with ID ${id} not found` });
    }

    const deletedStudent = students.splice(index, 1);

    res.json({
        message: "Student deleted successfully",
        student: deletedStudent[0],
    });
});

app.listen(PORT, () => {
    console.log(`Student API server is running on http://localhost:${PORT}`);
});
