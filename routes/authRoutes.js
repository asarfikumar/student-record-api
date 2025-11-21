const express = require("express");
const { loginHandler, meHandler, registerHandler, logoutHandler } = require("../controller/authController");
const authRouter= express.Router();

authRouter.route("/loginHandler").post(loginHandler);
authRouter.route("/registerHandle").post(registerHandler);
authRouter.route("/meHandle").get(meHandler);
authRouter.route("/logoutHandle").post(logoutHandler);

module.exports = authRouter;