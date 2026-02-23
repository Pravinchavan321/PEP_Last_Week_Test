const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());

const authMiddleware = (req, res, next) => {
    const role = req.cookies.role;

    if (!role) {
        return res
            .status(401)
            .json({ message: "Unauthorized. Please login first." });
    }

    req.userRole = role;
    next();
};

app.post("/login", (req, res) => {
    const { role } = req.body;

    if (!role || !["admin", "client"].includes(role.toLowerCase())) {
        return res
            .status(400)
            .json({ message: "Invalid role. Must be 'admin' or 'client'." });
    }

    const normalizedRole = role.toLowerCase();

    res.cookie("role", normalizedRole, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000,
    });

    const displayRole = normalizedRole === "admin" ? "Admin" : "Client";
    res.json({ message: `${displayRole} LoggedIn` });
});

app.get("/dashboard", authMiddleware, (req, res) => {
    const displayRole = req.userRole === "admin" ? "Admin" : "Client";
    res.json({ message: `Welcome ${displayRole}` });
});

app.post("/logout", (req, res) => {
    res.clearCookie("role");
    res.json({ message: "Logged out successfully" });
});

app.listen(PORT, () => {
    console.log(
        `Role-Based Access Control API is running on http://localhost:${PORT}`
    );
});
