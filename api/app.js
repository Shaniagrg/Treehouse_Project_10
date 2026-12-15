"use strict";

// load modules
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const { sequelize } = require("./models");

// variable to enable global error logging
const enableGlobalErrorLogging =
  process.env.ENABLE_GLOBAL_ERROR_LOGGING === "true";

// create the Express app
const app = express();

//configure cors middleware function
const corsOptions = {
  origin: "http://localhost:5173",
  optionsSuccessStatus: 200, // some legacy browsers (IE11, various SmartTVs) choke on 204
};

//import user route
const userRoutes = require("./routes/users");
//import course route
const courseRoutes = require("./routes/courses");

app.use(cors(corsOptions));
app.use(express.json());

// setup morgan which gives us http request logging
app.use(morgan("dev"));

//mount users routes under /api
app.use("/api", userRoutes);
//mount courses routes under /api
app.use("/api", courseRoutes);

// setup a friendly greeting for the root route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the REST API project!",
  });
});

// send 404 if no other route matched
app.use((req, res) => {
  res.status(404).json({
    message: "Route Not Found",
  });
});

// setup a global error handler
app.use((err, req, res, next) => {
  if (enableGlobalErrorLogging) {
    console.error(`Global error handler: ${JSON.stringify(err.stack)}`);
  }

  if (
    err.name === "SequelizeValidationError" ||
    err.name === "SequelizeUniqueConstraintError"
  ) {
    const errors = err.errors.map((error) => error.message);
    return res.status(400).json({ errors });
  }

  res.status(err.status || 500).json({
    message: err.message,
    error: {},
  });
});

// set our port
app.set("port", process.env.PORT || 5000);

// start listening on our port
(async () => {
  try {
    await sequelize.authenticate();
    console.log(
      "Database connection to fsjstd-restapi.db established successfully."
    );

    const server = app.listen(app.get("port"), () => {
      console.log(
        `Express server is listening on port ${server.address().port}`
      );
    });
  } catch (error) {
    console.error("Error connecting to the database: ", error);
  }
})();
