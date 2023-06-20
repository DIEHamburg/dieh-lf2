const jwt = require("jsonwebtoken");
module.exports = {
  validateRegister: (req, res, next) => {
    // username min length 3
    if (!req.body.username || req.body.username.length < 3) {
      return res.status(400).send({
        message: 'The username should be at least 3 characters long.',
      });
    }
    // password min 6 chars
    if (!req.body.password || req.body.password.length < 6) {
      return res.status(400).send({
        message: 'The password should be at least 6 characters long.',
      });
    }
    // password (repeat) must match
    if (!req.body.passwordRepeat ||
      req.body.password != req.body.passwordRepeat ) {
        return res.status(400).send({
          message: 'Both passwords must match.',
        });
    }
    next();
  },
  
  isLoggedIn: (req, res, next) => {
    if (!req.headers.authorization) {
      return res.status(400).send({
        message: 'Your session is not valid!',
      });
    }
    try {
      const authHeader  = req.headers.authorization,
            token       = authHeader.split(' ')[1],
            decoded     = jwt.verify(token, 'SECRETKEY');

      req.userData = decoded;
      next();
    } catch (err) {
      return res.status(400).send({
        message: 'You must be logged in!',
      });
    }
  }
};