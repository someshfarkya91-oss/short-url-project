const { getUser } = require("../service/auth");

function restrictToLoggedinUserOnly(req, res, next) {
    const userUid = req.cookies?.uid;

    if (!userUid) return res.redirect("/login");

    const userId = getUser(userUid);

    if (!userId) return res.redirect("/login");

    req.user = { _id: userId }; // FIX
    next();
}

function checkAuth(req, res, next) {
    const userUid = req.cookies?.uid;

    const userId = getUser(userUid);

    req.user = userId ? { _id: userId } : null; // FIX
    next();
}

module.exports = {
    restrictToLoggedinUserOnly,
    checkAuth,
};