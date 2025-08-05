const express = require('express');
const User = require('../models/User');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const fetchuser = require('../middleware/fetchuser');

const JWT_SECRET = 'Zeeshanisagood$boy';
//ROUTE 1: Create a user using: POST "/api/auth/createuser". No login required
router.post(
  '/createuser',
  [
    // Added validation middlewares for 'name', 'email', and 'password' fields
    body('name', "Enter a valid name").isLength({ min: 3 }),
    body('email', "Enter a valid email").isEmail(),
    body('password', "Password must be at least 8 characters").isLength({ min: 8 })
  ],
  async (req, res) => {
    let Success = false;
    // Validating the request after applying validation middlewares
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ Success, errors: errors.array() });
    }

    // Create a new user if validation is successful
    try {


      let user = await User.findOne({ email: req.body.email });

      if (user) {
        return res.status(400).json({ Success, error: "Sorry a user with this email already exists" });
      }
      const salt = await bcrypt.genSalt(10);
      const secPass = await bcrypt.hash(req.body.password, salt);
      user = await User.create({
        name: req.body.name,
        password: secPass,
        email: req.body.email
      });
      const data =
      {
        user:
        {
          id: user.id
        }
      }
      const authtoken = jwt.sign(data, JWT_SECRET);
      // res.json({ user })
      Success = true;
      res.json({ Success, authtoken })
    } catch (error) {
      console.error(error.message);
      res.status(500).send("Internal server Error")
    }
  })

//ROUTE 2: Authenticate a user using: POST "/api/auth/login". No login required
router.post(
  '/login',
  [
    // Added validation middlewares for 'name', 'email', and 'password' fields
    body('email', "Enter a valid email").isEmail(),
    body('password', "Password cannot be blanked").exists(),
  ],
  async (req, res) => {
    let Success = false;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    try {
      let user = await User.findOne({ email });
      if (!user) {
        Success = false;
        return res.status(400).json({ Success, error: "Please try to login with correct credentials" })
      }
      const passwordCompare = await bcrypt.compare(password, user.password);
      if (!passwordCompare) {
        Success = false;
        return res.status(400).json({ Success, error: "Please try to login with correct credentials" })
      }
      const data =
      {
        user:
        {
          id: user.id
        }
      }
      const authtoken = jwt.sign(data, JWT_SECRET);
      Success = true;
      res.json({ Success, authtoken })

    } catch (error) {
      console.error(error.message);
      res.status(500).send("Internal server Error");
    }
  });
//ROUTE 3: Get logdedin user details using: POST "/api/auth/getuser".login required
router.post('/getuser', fetchuser, async (req, res) => {

  try {
    userId = req.user.id;
    const user = await User.findById(userId).select("-password");
    res.send(user)
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal server Error");
  }
});
module.exports = router;
