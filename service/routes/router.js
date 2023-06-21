const express           = require('express'),
      router            = express.Router(),
      bcrypt            = require('bcryptjs'),
      uuid              = require('uuid'),
      jwt               = require('jsonwebtoken'),
      db                = require('../lib/db.js'),
      userMiddleware    = require('../middleware/users.js');

// Register Route
router.post('/register', userMiddleware.validateRegister, (req, res, next) => {
    db.query('SELECT uuid FROM users WHERE LOWER(username) = LOWER(?)',
        [req.body.username],
        (err, result) => {   // Insert into ingredients
        if (result && result.length) {
            return res.status(409).send({
                message: 'This username is already in use!',
            });
        }
        // username not in use
        bcrypt.hash(req.body.password, 10, (err, passHash) => {
            if (err) {
                return res.status(500).send({
                    message: err.sqlMessage,
                });
            }
            db.query('INSERT INTO users (uuid, username, firstName, lastName, password, registered) VALUES (?, ?, ?, ?, ?, now());',
                [uuid.v4(), req.body.username, req.body.firstName, req.body.lastName, passHash],
                (err, result) => {
                    if (err) {
                        return res.status(400).send({
                            message: err.sqlMessage,
                        });
                    }
                    return res.status(201).send({
                        message: 'Registered!',
                    });
                }
            );
        });
    });
});

// Login Route
router.post('/login', (req, res, next) => {
    db.query('SELECT * FROM users WHERE username = ?;',
        [req.body.username],
        (err, result) => {
            if (err) {
                return res.status(400).send({
                    message: err,
                });
            }
            if (!result.length) {
                return res.status(400).send({
                    message: 'The username or password is incorrect!',
                });
            }
            bcrypt.compare(
                req.body.password,
                result[0]['password'],
                (bErr, bResult) => {
                    if (bErr) {
                        return res.status(400).send({
                            message: 'The username or password is incorrect!',
                        });
                    }
                    if (bResult) {
                        const token = jwt.sign(
                            {
                                username: result[0].username,
                                userID: result[0].uuid,
                            },
                            'SECRETKEY',
                            { expiresIn: '7d' }
                        );
                        db.query('UPDATE users SET lastLogin = now() WHERE uuid = ?;',
                            [result[0].uuid,]
                        );
                        result[0].password = null;
                        return res.status(200).send({
                            message: 'Logged in!',
                            token,
                            user: result[0],
                        });
                    }
                    return res.status(400).send({
                        message: 'The username or password is incorrect!',
                    });
                }
            )
        }
    )
});

// Path, that can only admin see
router.get('/username', userMiddleware.isLoggedIn, (req, res, next) => {
    return res.status(200).send({
        message: 'Only logged in user can see this.',
        username: req.userData.username
    });
});

router.get('/categories', (req, res, next) => {
    db.query('SELECT categoryID, categoryName FROM categories ORDER BY categoryName ASC;',
        (err, result) => {
            if (err) {
                return res.status(400).send({
                    message: err.sqlMessage,
                });
            } else if (result.length === 0) {
                return res.status(404).send({
                    message: "No data found.",
                })
            } else {
                return res.status(200).send({
                    message: "Success",
                    data: result
                });
            }
        }
    )
});

router.get(['/games/:filter', '/games'], (req, res, next) => {
    if (req.params.filter === "onlyActionAdvGames") {
        db.query('SELECT gameID, gameName, categoryName, gamePrice FROM games LEFT JOIN categories ON gameCategoryID = categoryID WHERE categoryID = 4 ORDER BY gameName ASC;',
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(400).send({
                        message: "No data found."
                    })
                } else {
                    return res.status(200).send({
                        message: "Success",
                        data: result
                    });
                }
            }
        )
    } else {
        db.query('SELECT gameID, gameName, categoryName, gamePrice FROM games LEFT JOIN categories ON gameCategoryID = categoryID ORDER BY gameName ASC;',
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(404).send({
                        message: "No data found.",
                    })
                } else {
                    return res.status(200).send({
                        message: "Success",
                        data: result
                    });
                }
            }
        )
    }
});

router.delete('/game/:id', (req, res, next) => {
    db.query('SELECT gameID FROM games WHERE gameID = ?;',
        [req.params.id],
        (err, result) => {
            if (err) {
                return res.status(400).send({
                    message: err.sqlMessage,
                });
            } else if (result.length <= 0) {
                return res.status(404).send({
                    message: 'No game found.',
                });
            }
            db.query('DELETE FROM games WHERE gameID = ?;',
                [req.params.id],
                (delError, delResult) => {
                    if (delError) {
                        return res.status(400).send({
                            message: delError.sqlMessage,
                        });
                    }
                    return res.status(200).send({
                        message: "Success",
                        data: result
                    });
                }
            )
        }
    )
});

router.post('/games', (req, res, next) => {
    let values = [req.body.gameName, req.body.gameCategoryID, req.body.gamePrice];
    db.query('INSERT INTO games (gameName, gameCategoryID, gamePrice) VALUES (?);',
        [values],
        (err, result) => {
            if (err) {
                return res.status(400).send({
                    message: err.sqlMessage,
                });
            } else {
                return res.status(200).send({
                    message: "Success",
                    data: result
                });
            }
        }
    )
});

router.get('/game/:id', (req, res, next) => {
    db.query('SELECT gameID, gameName, categoryID, categoryName, gamePrice FROM games LEFT JOIN categories ON gameCategoryID = categoryID WHERE gameID = ? LIMIT 1;',
        [req.params.id],
        (err, result) => {
            if (err) {
                return res.status(400).send({
                    message: err.sqlMessage,
                });
            } else if (result.length === 0) {
                return res.status(404).send({
                    message: "No data found.",
                })
            } else {
                return res.status(200).send({
                    message: "Success",
                    data: result
                });
            }
        }
    )
});

router.put('/game/:id', (req, res, next) => {
    db.query('UPDATE games SET gameName = ?, gameCategoryID = ?, gamePrice = ? WHERE gameID = ?;',
        [req.body.gameName,req.body.gameCategoryID,
        req.body.gamePrice,req.params.id],
        (err, result) => {
            if (err) {
                return res.status(400).send({
                    message: err.sqlMessage,
                });
            } else {
                return res.status(200).send({
                    message: "Success",
                    data: result
                });
            }
        }
    )
});

module.exports = router;