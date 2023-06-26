const jwt = require("jsonwebtoken"),
      db  = require('../lib/db.js');

module.exports = {
  validateRegister: (req, res, next) => {
    // username min length 3
    if (!req.body.username || req.body.username.length < 3) {
      return res.status(400).send({
        message: 'Der Username sollte mindestens 3 Zeichen lang sein.',
      });
    }
    // password min 6 chars
    if (!req.body.password || req.body.password.length < 6) {
      return res.status(400).send({
        message: 'Das Passwort sollte mindestens 6 Zeichen lang sein.',
      });
    }
    // password (repeat) must match
    if (!req.body.passwordRepeat ||
      req.body.password != req.body.passwordRepeat ) {
        return res.status(400).send({
          message: 'Beide Passwörter müssen übereinstimmen.',
        });
    }
    next();
  },
  
  validateNewPassword: (req, res, next) => {
    // password min 6 chars
    if (!req.body.password || req.body.password.length < 6) {
      return res.status(400).send({
        message: 'Das Passwort sollte mindestens 6 Zeichen lang sein.',
      });
    }
    // password (repeat) must match
    if (!req.body.passwordRepeat ||
      req.body.password != req.body.passwordRepeat ) {
        return res.status(400).send({
          message: 'Beide Passwörter müssen übereinstimmen.',
        });
    }
    next();
  },

  isLoggedIn: (req, res, next) => {
    req.userData = "";
    if (!req.headers.authorization) {
      return res.status(400).send({
        message: 'Deine Sitzung ist nicht gültig!',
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
        message: 'Du musst eingeloggt sein!',
      });
    }
  },

  isAdmin: (req, res, next) => {
    res.isAdmin = false;
    db.query('SELECT isAdmin FROM users WHERE username = ? AND uuid = ? AND isAdmin = 1 AND loeschkennzeichen = 0 LIMIT 1;',
      [req.userData.username, req.userData.uuid],
      (err, result) => {
        if (err) {
          return res.status(400).send({
            message: "Unerwarteter Fehler",
          });
        } else if (result.length !== 0) {
          res.isAdmin = true;
        }
        next();
      }
    )
  }
};