const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();
const PORT = 3000;

app.use(cookieParser());

app.get("/visit", (req, res) => {
    let visitCount = parseInt(req.cookies.visitCount) || 0;

    visitCount += 1;

    res.cookie("visitCount", visitCount, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000,
    });

    res.json({
        message: `You have visited this page ${visitCount} time${visitCount > 1 ? "s" : ""}`,
    });
});

app.get("/reset", (req, res) => {
    res.clearCookie("visitCount");

    res.json({
        message: "Visit count reset",
    });
});

app.listen(PORT, () => {
    console.log(`Visit Counter API is running on http://localhost:${PORT}`);
});
