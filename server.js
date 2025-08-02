const express = require("express");
const app = express();
const PORT = 5000;
const data = require("./data.json");


app.use(express.json());

// GET all profiles
app.get("/api/profile", function (req, res) {
  res.json(data);
});

// CREATE a profile
app.post("/api/create-profile", function (req, res) {
  const { profile, name } = req.body;
  let errors = [];

  if (!profile)
    errors.push({
      message: "Profile is required",
    });
  if (!name)
    errors.push({
      message: "Name is required.",
    });

  if (errors.length > 0) {
    return res.status(400).json(errors);
  }

  const newId =
    data.length > 0 ? Math.max(...data.map((p) => parseInt(p.id))) + 1 : 1;

  const newProfile = { id: newId, profile, name };

  data.push(newProfile);

  res.status(201).json({
    message: "Profile has been created successfully",
    newProfile,
  });
});

// DELETE a profile by ID
app.delete("/api/delete/:id", function (req, res) {
  const { id } = req.params;
  const findIndex = data.findIndex((item) => item.id === parseInt(id));

  if (findIndex === -1)
    return res.status(404).json({
      message: "No profile has been found",
    });

  const deleted = data.splice(findIndex, 1)[0];

  res.status(200).json({
    message: "Profile has been deleted successfully",
    deleted,
  });
});

// UPDATE a profile by ID
app.put("/api/update-profile/:id", function (req, res) {
  const { id } = req.params;
  const { profile, name } = req.body;

  const foundProfile = data.find((item) => item.id === parseInt(id));

  if (!foundProfile)
    return res.status(404).json({
      message: "No profile has been found",
    });

  let errors = [];

  if (!profile)
    errors.push({
      message: "Profile is required",
    });
  if (!name)
    errors.push({
      message: "Name is required.",
    });

  if (errors.length > 0) {
    return res.status(400).json(errors);
  }

  foundProfile.profile = profile;
  foundProfile.name = name;

  res.status(200).json({
    message: "Profile has been updated successfully",
    updated: foundProfile,
  });
});

// Start server
app.listen(PORT, function () {
  console.log(`http://localhost:${PORT}`);
});

