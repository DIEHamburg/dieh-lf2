const express           = require('express'),
      router            = express.Router(),
      bcrypt            = require('bcryptjs'),
      uuid              = require('uuid'),
      jwt               = require('jsonwebtoken'),
      db                = require('../lib/db.js'),
      userMiddleware    = require('../middleware/users.js');

// Register Route
router.post('/register', userMiddleware.validateRegister, (req, res, next) => {
    db.query('SELECT uuid FROM users WHERE LOWER(username) = LOWER(?) AND loeschkennzeichen = 0',
        [req.body.username],
        (err, result) => {   // Insert into ingredients
        if (result && result.length) {
            return res.status(409).send({
                message: 'Der Username wird bereits verwendet!',
            });
        }
        // username not in use
        bcrypt.hash(req.body.password, 10, (err, passHash) => {
            if (err) {
                return res.status(500).send({
                    message: err.sqlMessage,
                });
            }
            db.query('INSERT INTO users (uuid, username, firstName, lastName, firma, password, registered) VALUES (?, ?, ?, ?, ?, ?, now());',
                [uuid.v4(), req.body.username, req.body.firstName, req.body.lastName, req.body.firma, passHash],
                (err, result) => {
                    if (err) {
                        return res.status(400).send({
                            message: err.sqlMessage,
                        });
                    }
                    return res.status(201).send({
                        message: 'Registriert!',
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
                    message: err.sqlMessage,
                });
            }
            if (!result.length) {
                return res.status(400).send({
                    message: 'Der Username und das Passwort stimmen nicht überein!',
                });
            }
            bcrypt.compare(
                req.body.password,
                result[0]['password'],
                (bErr, bResult) => {
                    if (bErr) {
                        return res.status(400).send({
                            message: 'Der Username und das Passwort stimmen nicht überein!',
                        });
                    }
                    if (bResult) {
                        const token = jwt.sign(
                            {
                                username: result[0].username,
                                uuid: result[0].uuid,
                            },
                            'SECRETKEY',
                            { expiresIn: '7d' }
                        );
                        db.query('UPDATE users SET lastLogin = now() WHERE uuid = ? AND loeschkennzeichen = 0;',
                            [result[0].uuid,]
                        );
                        result[0].password = null;
                        return res.status(200).send({
                            message: 'Eingeloggt!',
                            token,
                            user: result[0],
                        });
                    }
                    return res.status(400).send({
                        message: 'Der Username und das Passwort stimmen nicht überein!',
                    });
                }
            )
        }
    )
});

// Path, that can only admin see
router.get('/users/:filter', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    }
    db.query('SELECT uuid, username, firstName, lastName, registered, firma, lastLogin, kundenrabatt, isAdmin FROM users WHERE loeschkennzeichen = 0 ORDER BY username ASC;',
        (err, result) => {
            if (err) {
                return res.status(400).send({
                    message: err.sqlMessage,
                });
            } else if (result.length === 0) {
                return res.status(204).send({
                    message: "Keine Daten gefunden.",
                })
            } else {
                return res.status(200).send({
                    message: "Erfolgreich",
                    data: result
                });
            }
        }
    )
});

router.get('/user/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (!res.isAdmin && req.params.id !== req.userData.username) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else {
        db.query('SELECT uuid, username, firstName, lastName, registered, firma, lastLogin, kundenrabatt, isAdmin FROM users WHERE username = ? AND loeschkennzeichen = 0 LIMIT 1;',
            [req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden.",
                    })
                } else {
                    return res.status(200).send({
                        message: "Erfolgreich",
                        data: result
                    });
                }
            }
        )
    }
});

router.put('/user/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (res.isAdmin) {
        if (req.body.kundenrabatt === "") {
            req.body.kundenrabatt = null
        }
        db.query('UPDATE users SET firstName = ?, lastName = ?, firma = ?, kundenrabatt = ?, isAdmin = ? WHERE username = ? AND loeschkennzeichen = 0;',
            [req.body.firstName, req.body.lastName, req.body.firma,
            req.body.kundenrabatt, req.body.isAdmin, req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden.",
                    })
                } else {
                    db.query('SELECT uuid, username, firstName, lastName, registered, firma, lastLogin, kundenrabatt, isAdmin FROM users WHERE username = ? AND loeschkennzeichen = 0 LIMIT 1;',
                        [req.params.id],
                        (errT, resultT) => {
                            if (errT) {
                                return res.status(400).send({
                                    message: errT.sqlMessage,
                                });
                            } else if (resultT.length === 0) {
                                return res.status(204).send({
                                    message: "Keine Daten gefunden.",
                                })
                            } else {
                                return res.status(200).send({
                                    message: "Erfolgreich",
                                    data: result,
                                    user: resultT
                                });
                            }
                        }
                    )
                }
            }
        )
    } else {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    }
});

router.delete('/user/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (res.isAdmin) {
        db.query('SELECT username FROM users WHERE username = ? AND loeschkennzeichen = 0;',
            [req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length <= 0) {
                    return res.status(404).send({
                        message: 'No user found.',
                    });
                }
                db.query('UPDATE users SET loeschkennzeichen = 1 WHERE username = ? AND loeschkennzeichen = 0;',
                    [req.params.id],
                    (delError, delResult) => {
                        if (delError) {
                            return res.status(400).send({
                                message: delError.sqlMessage,
                            });
                        }
                        return res.status(200).send({
                            message: "Erfolgreich",
                            data: result
                        });
                    }
                )
            }
        )
    } else {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    }
});

router.post('/device', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else {
        req.body.kategorieID = parseFloat(req.body.kategorieID);
        req.body.nettoEK     = parseFloat(req.body.nettoEK);
        req.body.nettoVK     = parseFloat(req.body.nettoVK);
        let mwstVK      = (req.body.nettoVK / 100 * 19).toFixed(2),
            bruttoVK    = (req.body.nettoVK / 100 * 119).toFixed(2);

        db.query('INSERT INTO geraete (kategorieID, geraetName, hersteller, nettoEK, nettoVK, mwstVK, bruttoVK) VALUES (?, ?, ?, ?, ?, ?, ?);',
            [req.body.kategorieID, req.body.geraetName, req.body.hersteller, req.body.nettoEK, req.body.nettoVK, mwstVK, bruttoVK],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else {
                    db.query('SELECT * FROM geraete WHERE geraetID = @@IDENTITY LIMIT 1;',
                            [req.params.id],
                            (errT, resultT) => {
                                if (errT) {
                                    return res.status(400).send({
                                        message: errT.sqlMessage,
                                    });
                                } else if (resultT.length === 0) {
                                    return res.status(404).send({
                                        message: "Keine Daten gefunden.",
                                    })
                                } else {
                                    return res.status(200).send({
                                        message: "Erstellt",
                                        data: resultT
                                    });
                                }
                            }
                        )
                }
            }
        );
    }
});

router.get('/devices/:filter', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    // no Admin and not the own id
    if (    !res.isAdmin 
        &&  req.params.filter !== req.userData.uuid ) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    // Admin want all devices
    } else if (    res.isAdmin 
                && req.params.filter === "0" ) {
        db.query('SELECT geraetID, geraetName, g.kategorieID, kategorieName, hersteller, nettoEK, nettoVK, bruttoVK, mwstVK, bruttoVK FROM geraete AS g LEFT JOIN kategorien AS k ON g.kategorieID = k.kategorieID WHERE g.loeschkennzeichen = 0 ORDER BY geraetName ASC;',
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden.",
                    })
                } else {
                    return res.status(200).send({
                        message: "Erfolgreich",
                        data: result
                    });
                }
            }
        )
    // User or Admin can get devices for the :filter uuid
    } else {
        db.query('SELECT g.geraetID, geraetName, g.kategorieID, kategorieName, hersteller, nettoVK, mwstVK, bruttoVK FROM usersGeraete AS ug LEFT JOIN geraete AS g ON ug.geraetID = g.geraetID LEFT JOIN kategorien AS k ON g.kategorieID = k.kategorieID WHERE ug.uuid = ? AND g.loeschkennzeichen = 0 ORDER BY geraetName ASC;',
            [req.params.filter],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else {
                    db.query('SELECT geraetID, geraetName, g.kategorieID, kategorieName, hersteller, nettoEK, nettoVK, bruttoVK, mwstVK, bruttoVK FROM geraete AS g LEFT JOIN kategorien AS k ON g.kategorieID = k.kategorieID WHERE g.loeschkennzeichen = 0 ORDER BY geraetName ASC;',
                        [req.params.filter],
                        (Terr, Tresult) => {
                            if (Terr) {
                                return res.status(400).send({
                                    message: Terr.sqlMessage,
                                });
                            } else if (Tresult.length === 0) {
                                return res.status(200).send({
                                    message: "Erfolgreich",
                                    data: result
                                });
                            } else {
                                result.forEach(e => {
                                    e.selected = true;
                                });
                                // Tresult.forEach(e => {
                                //     e.selected = false;
                                // });
                                for(let i = 0; i < Tresult.length; i++) {
                                    if (result.find(fe => fe.geraetID === Tresult[i].geraetID)) {
                                        Tresult.splice(i, 1);
                                        i--;
                                    }
                                }
                                // Tresult.forEach(function(item, index, object) {
                                //     if (result.find(fe => fe.geraetID == item.geraetID)) {
                                //       object.splice(index, 1);
                                //     }
                                //   });
                                result = result.concat(Tresult);
                                return res.status(200).send({
                                    message: "Erfolgreich",
                                    data: result
                                });
                            }
                        }
                    )
                }
            }
        )
    }
});

router.get('/device/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else {
        db.query('SELECT geraetID, geraetName, g.kategorieID, kategorieName, hersteller, nettoEK, nettoVK, mwstVK, bruttoVK FROM geraete AS g LEFT JOIN kategorien AS k ON g.kategorieID = k.kategorieID WHERE geraetID = ? AND g.loeschkennzeichen = 0 LIMIT 1;',
            [req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden.",
                    })
                } else {
                    result[0].properties = [];
                    db.query('SELECT e.eigenschaftID, e.kategorieID, eigenschaft, wertID, w.geraetID, wert FROM eigenschaften AS e LEFT JOIN werte AS w ON w.eigenschaftID = e.eigenschaftID AND w.geraetID = ? WHERE e.loeschkennzeichen = 0 AND e.kategorieID = ?;',
                        [req.params.id, result[0].kategorieID],
                        (errT, resultT) => {
                            if (errT) {
                                return res.status(400).send({
                                    message: errT.sqlMessage,
                                });
                            } else if (resultT.length === 0) {
                                return res.status(200).send({
                                    message: "Erfolgreich",
                                    data: result
                                });
                            } else {
                                result[0].properties = resultT;


                                return res.status(200).send({
                                    message: "Erfolgreich",
                                    data: result
                                });
                            }
                        }
                    )

                    // return res.status(200).send({
                    //     message: "Erfolgreich",
                    //     data: result
                    // });
                }
            }
        )
    }
});

router.put('/device/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else {
        db.query('SELECT geraetID FROM geraete WHERE geraetID = ? LIMIT 1;',
            [req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden.",
                    })
                } else {
                    req.body.kategorieID = parseFloat(req.body.kategorieID);
                    req.body.nettoEK     = parseFloat(req.body.nettoEK);
                    req.body.nettoVK     = parseFloat(req.body.nettoVK);
                    let mwstVK      = (req.body.nettoVK / 100 * 19).toFixed(2),
                        bruttoVK    = (req.body.nettoVK / 100 * 119).toFixed(2);

                    db.query('UPDATE geraete SET kategorieID = ?, geraetName = ?, hersteller = ?, nettoEK = ?, nettoVK = ?, mwstVK = ?, bruttoVK = ? WHERE geraetID = ?;',
                        [req.body.kategorieID, req.body.geraetName, req.body.hersteller, req.body.nettoEK, req.body.nettoVK, mwstVK, bruttoVK, req.params.id],
                        (delError, delResult) => {
                            if (delError) {
                                return res.status(400).send({
                                    message: delError.sqlMessage,
                                });
                            } else {
                                db.query('SELECT geraetID, geraetName, g.kategorieID, kategorieName, hersteller, nettoEK, nettoVK, mwstVK, bruttoVK FROM geraete AS g LEFT JOIN kategorien AS k ON g.kategorieID = k.kategorieID WHERE geraetID = ? LIMIT 1;',
                                    [req.params.id],
                                    (errT, resultT) => {
                                        if (errT) {
                                            return res.status(400).send({
                                                message: errT.sqlMessage,
                                            });
                                        } else if (resultT.length === 0) {
                                            return res.status(204).send({
                                                message: "Keine Daten gefunden.",
                                            })
                                        } else {
                                            return res.status(200).send({
                                                message: "Erfolgreich",
                                                data: result,
                                                device: resultT
                                            });
                                        }
                                    }
                                )
                            }
                        }
                    )
                }
            }
        )
    }
});

router.delete('/device/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (res.isAdmin) {
        db.query('SELECT geraetID FROM geraete WHERE geraetID = ? AND loeschkennzeichen = 0;',
            [req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length <= 0) {
                    return res.status(404).send({
                        message: 'Kein Gerät gefunden.',
                    });
                }
                db.query('UPDATE geraete SET loeschkennzeichen = 1 WHERE geraetID = ? AND loeschkennzeichen = 0;',
                    [req.params.id],
                    (delError, delResult) => {
                        if (delError) {
                            return res.status(400).send({
                                message: delError.sqlMessage,
                            });
                        }
                        return res.status(200).send({
                            message: "Erfolgreich",
                            data: result
                        });
                    }
                )
            }
        )
    } else {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    }
});

router.post('/category', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else {
        db.query('INSERT INTO kategorien (kategorieName) VALUES (?);',
            [req.body.kategorieName],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else {
                    db.query('SELECT * FROM kategorien WHERE kategorieID = @@IDENTITY LIMIT 1;',
                        [req.params.id],
                        (errT, resultT) => {
                            if (errT) {
                                return res.status(400).send({
                                    message: errT.sqlMessage,
                                });
                            } else if (resultT.length === 0) {
                                return res.status(404).send({
                                    message: "Keine Daten gefunden.",
                                })
                            } else {
                                return res.status(200).send({
                                    message: "Erstellt",
                                    data: resultT
                                });
                            }
                        }
                    )
                }
            }
        );
    }
});

router.get('/categories/:filter', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    // only Admin can see all categories
    if (!res.isAdmin && req.params.filter === "personal") {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else if (req.params.filter === "personal") {
        db.query('SELECT DISTINCT k.kategorieID, kategorieName FROM usersGeraete AS ug LEFT JOIN geraete AS g on ug.geraetID = g.geraetID LEFT JOIN kategorien AS k ON g.kategorieID = k.kategorieID WHERE k.loeschkennzeichen = 0 ORDER BY k.kategorieID ASC;',
            [req.userData.uuid],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden.",
                    })
                } else {
                    return res.status(200).send({
                        message: "Erfolgreich",
                        data: result
                    });
                }
            }
        )
    } else {
        db.query('SELECT kategorieID, kategorieName FROM kategorien WHERE loeschkennzeichen = 0 ORDER BY kategorieName ASC;',
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden.",
                    })
                } else {
                    return res.status(200).send({
                        message: "Erfolgreich",
                        data: result
                    });
                }
            }
        )
    }
});

router.get('/category/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    // only Admin can see all categories
    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else {
        db.query('SELECT kategorieID, kategorieName FROM kategorien WHERE loeschkennzeichen = 0 AND kategorieID = ? LIMIT 1;',
            [req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden.",
                    })
                } else {
                    return res.status(200).send({
                        message: "Erfolgreich",
                        data: result
                    });
                }
            }
        )
    }
});

router.put('/category/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    // only Admin can see all categories
    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else {
        db.query('UPDATE kategorien SET kategorieName = ? WHERE loeschkennzeichen = 0 AND kategorieID = ? LIMIT 1;',
            [req.body.kategorieName, req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else {
                    db.query('SELECT kategorieID, kategorieName FROM kategorien WHERE kategorieID = ? LIMIT 1;',
                        [req.params.id],
                        (errT, resultT) => {
                            if (errT) {
                                return res.status(400).send({
                                    message: errT.sqlMessage,
                                });
                            } else if (resultT.length === 0) {
                                return res.status(204).send({
                                    message: "Keine Daten gefunden.",
                                })
                            } else {
                                return res.status(200).send({
                                    message: "Erfolgreich",
                                    data: result,
                                    category: resultT
                                });
                            }
                        }
                    )
                }
            }
        )
    }
});

router.delete('/category/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (res.isAdmin) {
        db.query('SELECT kategorieID FROM kategorien WHERE kategorieID = ? AND loeschkennzeichen = 0;',
            [req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length <= 0) {
                    return res.status(404).send({
                        message: 'Kein Gerät gefunden.',
                    });
                }
                db.query('UPDATE kategorien SET loeschkennzeichen = 1 WHERE kategorieID = ? AND loeschkennzeichen = 0;',
                    [req.params.id],
                    (delError, delResult) => {
                        if (delError) {
                            return res.status(400).send({
                                message: delError.sqlMessage,
                            });
                        }
                        return res.status(200).send({
                            message: "Erfolgreich",
                            data: result
                        });
                    }
                )
            }
        )
    } else {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    }
});

router.post('/property', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else {

        db.query('INSERT INTO eigenschaften (kategorieID, eigenschaft) VALUES (?, ?);',
            [req.body.kategorieID, req.body.eigenschaft],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else {
                    db.query('SELECT eigenschaftID, eigenschaft, e.kategorieID, kategorieName FROM eigenschaften AS e LEFT JOIN kategorien AS k ON e.kategorieID = k.kategorieID WHERE eigenschaftID = @@IDENTITY LIMIT 1;',
                            [req.params.id],
                            (errT, resultT) => {
                                if (errT) {
                                    return res.status(400).send({
                                        message: errT.sqlMessage,
                                    });
                                } else if (resultT.length === 0) {
                                    return res.status(404).send({
                                        message: "Keine Daten gefunden.",
                                    })
                                } else {
                                    return res.status(200).send({
                                        message: "Erstellt",
                                        data: resultT
                                    });
                                }
                            }
                        )
                }
            }
        );
    }
});

router.get('/properties/:filter', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    // only Admin can see all categories
    req.params.filter = parseFloat(req.params.filter);
    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else if (req.params.filter === 0) {
        db.query('SELECT eigenschaftID, eigenschaft, e.kategorieID, kategorieName FROM eigenschaften AS e LEFT JOIN kategorien as k on e.kategorieID = k.kategorieID WHERE e.loeschkennzeichen = 0 ORDER BY e.kategorieID AND eigenschaft ASC;',
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden.",
                    })
                } else {
                    return res.status(200).send({
                        message: "Erfolgreich",
                        data: result
                    });
                }
            }
        )
    } else {
        db.query('SELECT eigenschaftID, eigenschaft, e.kategorieID, kategorieName FROM eigenschaften AS e LEFT JOIN kategorien as k on e.kategorieID = k.kategorieID WHERE e.kategorieID = ? AND e.loeschkennzeichen = 0 ORDER BY eigenschaft ASC;',
            [req.params.filter],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden."
                    })
                } else {
                    return res.status(200).send({
                        message: "Erfolgreich",
                        data: result
                    });
                }
            }
        )
    }
});

router.get('/property/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    // only Admin can see all properties
    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else {
        db.query('SELECT eigenschaftID, eigenschaft, e.kategorieID, kategorieName FROM eigenschaften AS e LEFT JOIN kategorien AS k ON e.kategorieID = k.kategorieID WHERE e.loeschkennzeichen = 0 AND eigenschaftID = ? LIMIT 1;',
            [req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden.",
                    })
                } else {
                    return res.status(200).send({
                        message: "Erfolgreich",
                        data: result
                    });
                }
            }
        )
    }
});

router.put('/property/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    // only Admin can see all categories
    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else {
        req.body.kategorieID = parseFloat(req.body.kategorieID);

        db.query('UPDATE eigenschaften SET eigenschaft = ?, kategorieID = ? WHERE loeschkennzeichen = 0 AND eigenschaftID = ? LIMIT 1;',
            [req.body.eigenschaft, req.body.kategorieID, req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else {
                    db.query('SELECT eigenschaftID, eigenschaft, e.kategorieID, kategorieName FROM eigenschaften AS e LEFT JOIN kategorien AS k ON e.kategorieID = k.kategorieID WHERE e.loeschkennzeichen = 0 AND eigenschaftID = ? LIMIT 1;',
                        [req.params.id],
                        (errT, resultT) => {
                            if (errT) {
                                return res.status(400).send({
                                    message: errT.sqlMessage,
                                });
                            } else if (resultT.length === 0) {
                                return res.status(204).send({
                                    message: "Keine Daten gefunden.",
                                })
                            } else {
                                return res.status(200).send({
                                    message: "Erfolgreich",
                                    data: result,
                                    category: resultT
                                });
                            }
                        }
                    )
                }
            }
        )
    }
});

router.delete('/property/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (res.isAdmin) {
        db.query('SELECT eigenschaftID, eigenschaft, e.kategorieID, kategorieName FROM eigenschaften AS e LEFT JOIN kategorien AS k ON e.kategorieID = k.kategorieID WHERE e.loeschkennzeichen = 0 AND eigenschaftID = ? LIMIT 1;',
            [req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length <= 0) {
                    return res.status(404).send({
                        message: 'Kein Gerät gefunden.',
                    });
                }
                db.query('UPDATE eigenschaften SET loeschkennzeichen = 1 WHERE eigenschaftID = ? AND loeschkennzeichen = 0;',
                    [req.params.id],
                    (delError, delResult) => {
                        if (delError) {
                            return res.status(400).send({
                                message: delError.sqlMessage,
                            });
                        }
                        return res.status(200).send({
                            message: "Erfolgreich",
                            data: result
                        });
                    }
                )
            }
        )
    } else {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    }
});

router.post('/value', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else {
        req.body.eigenschaftID  = parseFloat(req.body.eigenschaftID);
        req.body.geraetID       = parseFloat(req.body.geraetID);

        db.query('SELECT wertID FROM werte WHERE eigenschaftID = ? AND geraetID = ? LIMIT 1;',
            [req.body.eigenschaftID, req.body.geraetID],
            (errV, resultV) => {
                if (errV) {
                    return res.status(400).send({
                        message: errT.sqlMessage,
                    });
                } else if (resultV.length === 0) {
                    // value doesn't exist already
                    db.query('SELECT kategorieID FROM geraete WHERE geraetID = ? AND loeschkennzeichen = 0 LIMIT 1;',
                        [req.body.geraetID, req.body.eigenschaftID],
                        (errDevice, resultDevice) => {
                            if (errDevice) {
                                return res.status(400).send({
                                    message: errDevice.sqlMessage,
                                });
                            } else if (resultDevice.length === 0) {
                                return res.status(404).send({
                                    message: "Das Gerät existiert nicht.",
                                })
                            } else {
                                db.query('SELECT kategorieID FROM eigenschaften WHERE eigenschaftID = ? AND loeschkennzeichen = 0 AND kategorieID = ? LIMIT 1;',
                                    [req.body.eigenschaftID, resultDevice[0].kategorieID],
                                    (errProperty, resultProperty) => {
                                        if (errProperty) {
                                            return res.status(400).send({
                                                message: errProperty.sqlMessage,
                                            });
                                        } else if (resultProperty.length === 0) {
                                            return res.status(404).send({
                                                message: "Die EIgenschaft oder das Gerät ist der Kategorie nicht zugewiesen.",
                                            })
                                        } else {
                                            db.query('INSERT INTO werte (eigenschaftID, geraetID, wert) VALUES (?, ?, ?);',
                                                [req.body.eigenschaftID, req.body.geraetID, req.body.wert],
                                                (err, result) => {
                                                    if (err) {
                                                        return res.status(400).send({
                                                            message: err.sqlMessage,
                                                        });
                                                    } else {
                                                        db.query('SELECT wertID, w.eigenschaftID, eigenschaft, w.geraetID, geraetName, wert FROM werte AS w LEFT JOIN geraete AS g ON w.geraetID = g.geraetID LEFT JOIN eigenschaften AS e ON w.eigenschaftID = e.eigenschaftID WHERE wertID = @@IDENTITY LIMIT 1;',
                                                            [req.params.id],
                                                            (errT, resultT) => {
                                                                if (errT) {
                                                                    return res.status(400).send({
                                                                        message: errT.sqlMessage,
                                                                    });
                                                                } else if (resultT.length === 0) {
                                                                    return res.status(404).send({
                                                                        message: "Keine Daten gefunden.",
                                                                    })
                                                                } else {
                                                                    return res.status(200).send({
                                                                        message: "Erstellt",
                                                                        data: resultT
                                                                    });
                                                                }
                                                            }
                                                        )
                                                    }
                                                }
                                            );
                                        }
                                    }
                                )
                            }
                        }
                    )
                } else {
                    // value exist already
                    db.query('UPDATE werte SET wert = ? WHERE wertID = ?;',
                        [req.body.wert, resultV[0].wertID],
                        (err, result) => {
                            if (err) {
                                return res.status(400).send({
                                    message: err.sqlMessage,
                                });
                            } else {
                                db.query('SELECT wertID, w.eigenschaftID, eigenschaft, w.geraetID, geraetName, wert FROM werte AS w LEFT JOIN geraete AS g ON w.geraetID = g.geraetID LEFT JOIN eigenschaften AS e ON w.eigenschaftID = e.eigenschaftID WHERE wertID = ? LIMIT 1;',
                                    [resultV[0].wertID],
                                    (errT, resultT) => {
                                        if (errT) {
                                            return res.status(400).send({
                                                message: errT.sqlMessage,
                                            });
                                        } else if (resultT.length === 0) {
                                            return res.status(404).send({
                                                message: "Keine Daten gefunden.",
                                            })
                                        } else {
                                            return res.status(200).send({
                                                message: "Geändert",
                                                data: resultT
                                            });
                                        }
                                    }
                                )
                            }
                        }
                    );
                }
            }
        )
    }
});

router.put('/value/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    // only Admin can see all categories
    req.params.id = parseFloat(req.params.id);

    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else if (req.params.id === 0) {
        req.body.eigenschaftID = parseFloat(req.body.eigenschaftID);
        req.body.geraetID = parseFloat(req.body.geraetID);

        db.query('UPDATE werte SET wert = ?, WHERE eigenschaftID = ? AND geraetID = ?;',
            [req.body.wert, req.body.eigenschaftID, req.body.geraetID],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else {
                    db.query('SELECT wertID, w.eigenschaftID, eigenschaft, w.geraetID, geraetName, wert FROM werte AS w LEFT JOIN geraete AS g ON w.geraetID = g.geraetID LEFT JOIN eigenschaften AS e ON w.eigenschaftID = e.eigenschaftID WHERE w.eigenschaftID = ? AND w.geraetID = ? LIMIT 1;',
                        [req.body.eigenschaftID, req.body.geraetID],
                        (errT, resultT) => {
                            if (errT) {
                                return res.status(400).send({
                                    message: errT.sqlMessage,
                                });
                            } else if (resultT.length === 0) {
                                return res.status(404).send({
                                    message: "Keine Daten gefunden.",
                                })
                            } else {
                                return res.status(200).send({
                                    message: "Geändert",
                                    data: resultT
                                });
                            }
                        }
                    )
                }
            }
        );
    } else {
        db.query('UPDATE werte SET wert = ? WHERE wertID = ?;',
            [req.body.wert, req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else {
                    db.query('SELECT wertID, w.eigenschaftID, eigenschaft, w.geraetID, geraetName, wert FROM werte AS w LEFT JOIN geraete AS g ON w.geraetID = g.geraetID LEFT JOIN eigenschaften AS e ON w.eigenschaftID = e.eigenschaftID WHERE wertID = ? LIMIT 1;',
                        [req.params.id],
                        (errT, resultT) => {
                            if (errT) {
                                return res.status(400).send({
                                    message: errT.sqlMessage,
                                });
                            } else if (resultT.length === 0) {
                                return res.status(404).send({
                                    message: "Keine Daten gefunden.",
                                })
                            } else {
                                return res.status(200).send({
                                    message: "Geändert",
                                    data: resultT
                                });
                            }
                        }
                    )
                }
            }
        );
    }
});

router.delete('/value/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (res.isAdmin) {
        db.query('SELECT wertID FROM werte WHERE wertID = ? LIMIT 1;',
            [req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length <= 0) {
                    return res.status(404).send({
                        message: 'Kein Wert gefunden.',
                    });
                }
                db.query('DELETE FROM werte WHERE wertID = ?;',
                    [req.params.id],
                    (delError, delResult) => {
                        if (delError) {
                            return res.status(400).send({
                                message: delError.sqlMessage,
                            });
                        }
                        return res.status(200).send({
                            message: "Erfolgreich gelöscht"
                        });
                    }
                )
            }
        )
    } else {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    }
});

router.post('/usersgeraete', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (!res.isAdmin) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else {
        db.query('SELECT usersGeraeteID FROM usersGeraete WHERE geraetID = ? AND uuid = ? LIMIT 1;',
            [req.body.geraetID, req.body.uuid],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    db.query("INSERT INTO usersGeraete (geraetID, uuid) VALUES (?, ?)",
                        [req.body.geraetID, req.body.uuid],
                        (CreateErr, CreateResult) => {
                            if (CreateErr) {
                                return res.status(400).send({
                                    message: CreateErr.sqlMessage,
                                });
                            } else {
                                db.query('SELECT usersGeraeteID, geraetID, uuid FROM usersGeraete WHERE usersGeraeteID = @@IDENTITY LIMIT 1;',
                                    (CreateErr2, CreateResult2) => {
                                        if (CreateErr2) {
                                            return res.status(400).send({
                                                message: CreateErr2.sqlMessage,
                                            });
                                        } else if (CreateResult2.length === 0) {
                                            return res.status(404).send({
                                                message: "Keine Daten gefunden.",
                                            })
                                        } else {
                                            return res.status(200).send({
                                                message: "Erstellt",
                                                data: CreateResult2
                                            });
                                        }
                                    }
                                )
                            }
                        }
                    );
                } else {
                    db.query('UPDATE usersGeraete SET geraetID = ?, uuid = ? WHERE usersGeraeteID = ?;',
                        [req.body.geraetID, req.body.uuid, result[0].usersGeraeteID],
                        (UpdateError, UpdateResult) => {
                            if (UpdateError) {
                                return res.status(400).send({
                                    message: UpdateError.sqlMessage,
                                });
                            } else {
                                db.query('SELECT usersGeraeteID, geraetID, uuid FROM usersGeraete WHERE usersGeraeteID = ? LIMIT 1;',
                                    [result[0].usersGeraeteID],
                                    (errT, resultT) => {
                                        if (errT) {
                                            return res.status(400).send({
                                                message: errT.sqlMessage,
                                            });
                                        } else if (resultT.length === 0) {
                                            return res.status(204).send({
                                                message: "Keine Daten gefunden.",
                                            })
                                        } else {
                                            return res.status(200).send({
                                                message: "Erfolgreich",
                                                data: result,
                                                userdevice: resultT
                                            });
                                        }
                                    }
                                )
                            }
                        }
                    )
                }
            }
        )
    }
});

router.delete('/usersgeraete/:geraetID/:uuid', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (res.isAdmin) {
        db.query('SELECT usersGeraeteID FROM usersGeraete WHERE geraetID = ? AND uuid = ? LIMIT 1;',
            [req.params.geraetID, req.params.uuid],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length <= 0) {
                    return res.status(404).send({
                        message: 'Kein Wert gefunden.',
                    });
                }
                db.query('DELETE FROM usersGeraete WHERE usersGeraeteID = ?;',
                    [result[0].usersGeraeteID],
                    (delError, delResult) => {
                        if (delError) {
                            return res.status(400).send({
                                message: delError.sqlMessage,
                            });
                        }
                        return res.status(200).send({
                            message: "Erfolgreich gelöscht"
                        });
                    }
                )
            }
        )
    } else {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    }
});

router.post('/order', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (!res.isAdmin && req.body.uuid !== req.userData.uuid && req.body.uuid !== 0) {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    } else {
        if (req.body.uuid === 0) {
            req.body.uuid = req.userData.uuid;
        }
        db.query('INSERT INTO bestellungen (uuid) VALUES (?);',
            [req.body.uuid],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else {
                    db.query('SELECT bestellungID, uuid, status, bNettoEK, bNettoVK, bMwstVK, bBruttoVK FROM bestellungen WHERE bestellungID = @@IDENTITY LIMIT 1;',
                        [req.params.id],
                        (errT, resultT) => {
                            if (errT) {
                                return res.status(400).send({
                                    message: errT.sqlMessage,
                                });
                            } else if (resultT.length === 0) {
                                return res.status(404).send({
                                    message: "Keine Daten gefunden.",
                                })
                            } else {
                                return res.status(200).send({
                                    message: "Erstellt",
                                    data: resultT
                                });
                            }
                        }
                    )
                }
            }
        );
    }
});

router.get('/order/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    // Validation missing
    // if (!res.isAdmin) {
    //     return res.status(401).send({
    //         message: 'Unzureichende Berechtigungen!',
    //     });
    // } else {
        db.query('SELECT DISTINCT b.bestellungID, uuid, status, bNettoEK, bNettoVK, bMwstVK, bBruttoVK, k.kategorieID, kategorieName FROM bestellungen AS b LEFT JOIN posten AS p ON b.bestellungID = p.bestellungID LEFT JOIN geraete AS g on p.geraetID = g.geraetID LEFT JOIN kategorien AS k ON g.kategorieID = k.kategorieID WHERE b.bestellungID = ?;',
            [req.params.id],
            (Oerr, Oresult) => {
                if (Oerr) {
                    return res.status(400).send({
                        message: Oerr.sqlMessage,
                    });
                } else if (Oresult.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden.",
                    })
                } else {
                    Oresult[0].geraete = [];
                    db.query('SELECT postenID, menge, g.geraetID, geraetName, g.kategorieID, kategorieName, hersteller, nettoEK, nettoVK, mwstVK, bruttoVK FROM bestellungen AS b LEFT JOIN posten AS p ON b.bestellungID = p.bestellungID LEFT JOIN geraete AS g ON g.geraetID = p.geraetID LEFT JOIN kategorien AS k ON g.kategorieID = k.kategorieID WHERE b.bestellungID = ? AND g.loeschkennzeichen = 0 ORDER BY kategorieName;',
                        [Oresult[0].bestellungID],
                        (err, result) => {
                            if (err) {
                                return res.status(400).send({
                                    message: err.sqlMessage,
                                });
                            } else if (result.length === 0) {
                                Oresult[0].geraete = result;
                                Oresult[0].geraete.forEach(oelement => {
                                    oelement.properties = [];
                                });
                                db.query('SELECT g.geraetID, geraetName, g.kategorieID, kategorieName, hersteller, nettoEK, nettoVK, mwstVK, bruttoVK FROM usersGeraete AS ug LEFT JOIN geraete AS g ON g.geraetID = ug.geraetID LEFT JOIN kategorien AS k ON g.kategorieID = k.kategorieID WHERE uuid = ? AND g.loeschkennzeichen = 0 ORDER BY kategorieName;',
                                    [Oresult[0].uuid],
                                    (errU, resultU) => {
                                        if (errU) {
                                            return res.status(400).send({
                                                message: errU.sqlMessage,
                                            });
                                        } else {
                                            let allDevices = resultU;
                                            for (let i = 0; i < allDevices.length; i++) {
                                                allDevices[i].properties = [];
                                                db.query('SELECT e.eigenschaftID, e.kategorieID, eigenschaft, wertID, w.geraetID, wert FROM eigenschaften AS e LEFT JOIN werte AS w ON w.eigenschaftID = e.eigenschaftID WHERE e.loeschkennzeichen = 0 AND e.kategorieID = ? AND (w.geraetID = ?) ORDER BY eigenschaft;',
                                                    [allDevices[i].kategorieID, allDevices[i].geraetID],
                                                    (errTU, resultTU) => {
                                                        if (errTU) {
                                                            return res.status(400).send({
                                                                message: errTU.sqlMessage,
                                                            });
                                                        } else {
                                                            allDevices[i].properties = resultTU;
                                                            if (    i + 1  === allDevices.length) {
                                                                Oresult[0].geraete.forEach(e => {
                                                                    e.selected = true;
                                                                });
                                                                for(let Ei = 0; Ei < allDevices.length; Ei++) {
                                                                    if (Oresult[0].geraete.find(fe => fe.geraetID === allDevices[Ei].geraetID)) {
                                                                        allDevices.splice(Ei, 1);
                                                                        Ei--;
                                                                    } else {
                                                                        allDevices[Ei].selected = false;
                                                                    }
                                                                }
                                                                Oresult[0].geraete = Oresult[0].geraete.concat(allDevices);
                                                                Oresult[0].geraete = Oresult[0].geraete.sort((a, b) => {
                                                                    if (a.kategorieID < b.kategorieID) {
                                                                        return - 1;
                                                                    }
                                                                })
                                                                return res.status(200).send({
                                                                    message: "Erfolgreich",
                                                                    data: Oresult
                                                                });
                                                            }
                                                        }
                                                    }
                                                )
                                            }   
                                        }
                                    }
                                );
                            } else {
                                Oresult[0].geraete = result;
                                for (let Oi = 0; Oi < Oresult[0].geraete.length; Oi++) {
                                    Oresult[0].geraete[Oi].properties = [];
                                    db.query('SELECT e.eigenschaftID, e.kategorieID, eigenschaft, wertID, w.geraetID, wert FROM eigenschaften AS e LEFT JOIN werte AS w ON w.eigenschaftID = e.eigenschaftID WHERE e.loeschkennzeichen = 0 AND e.kategorieID = ? AND (w.geraetID = ?) ORDER BY eigenschaft;',
                                        [Oresult[0].geraete[Oi].kategorieID, Oresult[0].geraete[Oi].geraetID],
                                        (errT, resultT) => {
                                            if (errT) {
                                                return res.status(400).send({
                                                    message: errT.sqlMessage,
                                                });
                                            } else {
                                                Oresult[0].geraete[Oi].properties = resultT;
                                                db.query('SELECT g.geraetID, geraetName, g.kategorieID, kategorieName, hersteller, nettoEK, nettoVK, mwstVK, bruttoVK FROM usersGeraete AS ug LEFT JOIN geraete AS g ON g.geraetID = ug.geraetID LEFT JOIN kategorien AS k ON g.kategorieID = k.kategorieID WHERE uuid = ? AND g.loeschkennzeichen = 0 ORDER BY kategorieName;',
                                                    [Oresult[0].uuid],
                                                    (errU, resultU) => {
                                                        if (errU) {
                                                            return res.status(400).send({
                                                                message: errU.sqlMessage,
                                                            });
                                                        } else {
                                                            let allDevices = resultU;
                                                            for (let i = 0; i < allDevices.length; i++) {
                                                                allDevices[i].properties = [];
                                                                db.query('SELECT e.eigenschaftID, e.kategorieID, eigenschaft, wertID, w.geraetID, wert FROM eigenschaften AS e LEFT JOIN werte AS w ON w.eigenschaftID = e.eigenschaftID WHERE e.loeschkennzeichen = 0 AND e.kategorieID = ? AND (w.geraetID = ?) ORDER BY eigenschaft;',
                                                                    [allDevices[i].kategorieID, allDevices[i].geraetID],
                                                                    (errTU, resultTU) => {
                                                                        if (errTU) {
                                                                            return res.status(400).send({
                                                                                message: errTU.sqlMessage,
                                                                            });
                                                                        } else {
                                                                            allDevices[i].properties = resultTU;
                                                                            if (    i + 1  === allDevices.length
                                                                                &&  Oi + 1 === Oresult[0].geraete.length) {
                                                                                Oresult[0].geraete.forEach(e => {
                                                                                    e.selected = true;
                                                                                });
                                                                                for(let Ei = 0; Ei < allDevices.length; Ei++) {
                                                                                    if (Oresult[0].geraete.find(fe => fe.geraetID === allDevices[Ei].geraetID)) {
                                                                                        allDevices.splice(Ei, 1);
                                                                                        Ei--;
                                                                                    } else {
                                                                                        allDevices[Ei].selected = false;
                                                                                    }
                                                                                }
                                                                                Oresult[0].geraete = Oresult[0].geraete.concat(allDevices);
                                                                                Oresult[0].geraete = Oresult[0].geraete.sort((a, b) => {
                                                                                    if (a.kategorieID < b.kategorieID) {
                                                                                        return - 1;
                                                                                    }
                                                                                })
                                                                                return res.status(200).send({
                                                                                    message: "Erfolgreich",
                                                                                    data: Oresult
                                                                                });
                                                                            }
                                                                        }
                                                                    }
                                                                )
                                                            }   
                                                        }
                                                    }
                                                );
                                            }
                                        }
                                    )
                                }
                            }
                        }
                    );
                }
            }
        )
    // }
});

router.get('/orders/:filter', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    // no Admin and not the own id
    if (   res.isAdmin 
        && req.params.filter === "all" ) {
        db.query('SELECT bestellungID, b.uuid, firstName, lastName, firma, status, bNettoEK, bNettoVK, bMwstVK, bBruttoVK FROM bestellungen AS b LEFT JOIN users AS u ON b.uuid = u.uuid ORDER BY bestellungID ASC;',
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden.",
                    })
                } else {
                    return res.status(200).send({
                        message: "Erfolgreich",
                        data: result
                    });
                }
            }
        )
    // User or Admin can get orders for the :filter uuid
    } else if (req.params.filter === "personal") {
        db.query('SELECT bestellungID, uuid, status, bNettoVK, bMwstVK, bBruttoVK FROM bestellungen WHERE uuid = ? AND status != 1 ORDER BY bestellungID ASC;',
            [req.userData.uuid],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    return res.status(204).send({
                        message: "Keine Daten gefunden.",
                    })
                } else {
                    return res.status(200).send({
                        message: "Erfolgreich",
                        data: result
                    });
                }
            }
        )
    }
});

router.put('/order/:id', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    // if (!res.isAdmin) {
    //     return res.status(401).send({
    //         message: 'Unzureichende Berechtigungen!',
    //     });
    // } else {
    if (req.statusChange) {
        let bStatus = parseInt(req.body.status);

        db.query('UPDATE bestellungen SET status = ? WHERE bestellungID = ?;',
            [bStatus, req.params.id],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else {
                    db.query('SELECT bestellungID, uuid, status, bNettoEK, bNettoVK, bMwstVK, bBruttoVK FROM bestellungen WHERE bestellungID = ? LIMIT 1;',
                        [req.params.id],
                        (errT, resultT) => {
                            if (errT) {
                                return res.status(400).send({
                                    message: errT.sqlMessage,
                                });
                            } else if (resultT.length === 0) {
                                return res.status(204).send({
                                    message: "Keine Daten gefunden.",
                                })
                            } else {
                                return res.status(200).send({
                                    message: "Erfolgreich",
                                    data: result,
                                    category: resultT
                                });
                            }
                        }
                    )
                }
            }
        );
    } else {
        let bStatus         = parseInt(req.body.status),
            bNettoEK        = 0.00,
            bNettoVK        = 0.00,
            bMwstVK         = 0.00,
            bBruttoVK       = 0.00;

        db.query('SELECT ROUND(nettoEK*menge, 2) AS nettoEK, ROUND(nettoVK*menge, 2) AS nettoVK FROM posten AS p LEFT JOIN geraete AS g ON p.geraetID = g.geraetID WHERE bestellungID = ?;',
            [req.params.id],
            (errS, resultS) => {
                if (errS) {
                    return res.status(400).send({
                        message: errS.sqlMessage,
                    });
                } else {
                    resultS.forEach(sElementForEach => {
                        bNettoEK = bNettoEK + parseFloat(sElementForEach.nettoEK);
                        bNettoVK = bNettoVK + parseFloat(sElementForEach.nettoVK);
                    });
                    bMwstVK = (bNettoVK / 100 * 19).toFixed(2);
                    bBruttoVK = (bNettoVK / 100 * 119).toFixed(2);
                    db.query('UPDATE bestellungen SET status = ?, bNettoEK = ?, bNettoVK = ?, bMwstVK = ?, bBruttoVK = ? WHERE bestellungID = ?;',
                        [bStatus, bNettoEK, bNettoVK, bMwstVK, bBruttoVK, req.params.id],
                        (err, result) => {
                            if (err) {
                                return res.status(400).send({
                                    message: err.sqlMessage,
                                });
                            } else {
                                db.query('SELECT bestellungID, uuid, status, bNettoEK, bNettoVK, bMwstVK, bBruttoVK FROM bestellungen WHERE bestellungID = ? LIMIT 1;',
                                    [req.params.id],
                                    (errT, resultT) => {
                                        if (errT) {
                                            return res.status(400).send({
                                                message: errT.sqlMessage,
                                            });
                                        } else if (resultT.length === 0) {
                                            return res.status(204).send({
                                                message: "Keine Daten gefunden.",
                                            })
                                        } else {
                                            return res.status(200).send({
                                                message: "Erfolgreich",
                                                data: result,
                                                category: resultT
                                            });
                                        }
                                    }
                                )
                            }
                        }
                    );
                }
            }
        );
    }

    // }
});

router.post('/posten', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    // if (!res.isAdmin) {
    //     return res.status(401).send({
    //         message: 'Unzureichende Berechtigungen!',
    //     });
    // } else {
    // VALIDATION MISSING !!!
        db.query('SELECT postenID, geraetID, bestellungID, menge FROM posten WHERE geraetID = ? AND bestellungID = ? LIMIT 1;',
            [req.body.geraetID, req.body.bestellungID],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length === 0) {
                    db.query("INSERT INTO posten (geraetID, bestellungID, menge) VALUES (?, ?, ?)",
                        [req.body.geraetID, req.body.bestellungID, req.body.menge],
                        (CreateErr, CreateResult) => {
                            if (CreateErr) {
                                return res.status(400).send({
                                    message: CreateErr.sqlMessage,
                                });
                            } else {
                                db.query('SELECT postenID, geraetID, bestellungID, menge FROM posten WHERE postenID = @@IDENTITY LIMIT 1;',
                                    (CreateErr2, CreateResult2) => {
                                        if (CreateErr2) {
                                            return res.status(400).send({
                                                message: CreateErr2.sqlMessage,
                                            });
                                        } else if (CreateResult2.length === 0) {
                                            return res.status(404).send({
                                                message: "Keine Daten gefunden.",
                                            })
                                        } else {
                                            return res.status(200).send({
                                                message: "Erstellt",
                                                data: CreateResult2
                                            });
                                        }
                                    }
                                );
                            }
                        }
                    );
                } else {
                    if (req.body.menge <= 0) {
                        db.query('DELETE FROM posten WHERE postenID = ?;',
                            [result[0].postenID],
                            (delError, delResult) => {
                                if (delError) {
                                    return res.status(400).send({
                                        message: delError.sqlMessage,
                                    });
                                }
                                return res.status(200).send({
                                    message: "Erfolgreich gelöscht"
                                });
                            }
                        )
                    } else {
                        db.query('UPDATE posten SET geraetID = ?, bestellungID = ?, menge = ? WHERE postenID = ?;',
                            [req.body.geraetID, req.body.bestellungID, req.body.menge, result[0].postenID],
                            (UpdateError, UpdateResult) => {
                                if (UpdateError) {
                                    return res.status(400).send({
                                        message: UpdateError.sqlMessage,
                                    });
                                } else {
                                    db.query('SELECT postenID, geraetID, bestellungID, menge FROM posten WHERE postenID = ? LIMIT 1;',
                                        [result[0].postenID],
                                        (errT, resultT) => {
                                            if (errT) {
                                                return res.status(400).send({
                                                    message: errT.sqlMessage,
                                                });
                                            } else if (resultT.length === 0) {
                                                return res.status(204).send({
                                                    message: "Keine Daten gefunden.",
                                                })
                                            } else {
                                                return res.status(200).send({
                                                    message: "Erfolgreich",
                                                    data: result,
                                                    userdevice: resultT
                                                });
                                            }
                                        }
                                    )
                                }
                            }
                        );
                    }
                }
            }
        )
    // }
});

router.delete('/posten/:geraetID/:orderID', userMiddleware.isLoggedIn, userMiddleware.isAdmin, (req, res, next) => {
    if (res.isAdmin) {
        db.query('SELECT usersGeraeteID FROM usersGeraete WHERE geraetID = ? AND uuid = ? LIMIT 1;',
            [req.params.geraetID, req.params.uuid],
            (err, result) => {
                if (err) {
                    return res.status(400).send({
                        message: err.sqlMessage,
                    });
                } else if (result.length <= 0) {
                    return res.status(404).send({
                        message: 'Kein Wert gefunden.',
                    });
                }
                db.query('DELETE FROM usersGeraete WHERE usersGeraeteID = ?;',
                    [result[0].usersGeraeteID],
                    (delError, delResult) => {
                        if (delError) {
                            return res.status(400).send({
                                message: delError.sqlMessage,
                            });
                        }
                        return res.status(200).send({
                            message: "Erfolgreich gelöscht"
                        });
                    }
                )
            }
        )
    } else {
        return res.status(401).send({
            message: 'Unzureichende Berechtigungen!',
        });
    }
});

// Template functions
// router.get('/categories', (req, res, next) => {
//     db.query('SELECT categoryID, categoryName FROM categories ORDER BY categoryName ASC;',
//         (err, result) => {
//             if (err) {
//                 return res.status(400).send({
//                     message: err.sqlMessage,
//                 });
//             } else if (result.length === 0) {
//                 return res.status(404).send({
//                     message: "Keine Daten gefunden.",
//                 })
//             } else {
//                 return res.status(200).send({
//                     message: "Erfolgreich",
//                     data: result
//                 });
//             }
//         }
//     )
// });

// router.get(['/games/:filter', '/games'], (req, res, next) => {
//     if (req.params.filter === "onlyActionAdvGames") {
//         db.query('SELECT gameID, gameName, categoryName, gamePrice FROM games LEFT JOIN categories ON gameCategoryID = categoryID WHERE categoryID = 4 ORDER BY gameName ASC;',
//             (err, result) => {
//                 if (err) {
//                     return res.status(400).send({
//                         message: err.sqlMessage,
//                     });
//                 } else if (result.length === 0) {
//                     return res.status(400).send({
//                         message: "Keine Daten gefunden."
//                     })
//                 } else {
//                     return res.status(200).send({
//                         message: "Erfolgreich",
//                         data: result
//                     });
//                 }
//             }
//         )
//     } else {
//         db.query('SELECT gameID, gameName, categoryName, gamePrice FROM games LEFT JOIN categories ON gameCategoryID = categoryID ORDER BY gameName ASC;',
//             (err, result) => {
//                 if (err) {
//                     return res.status(400).send({
//                         message: err.sqlMessage,
//                     });
//                 } else if (result.length === 0) {
//                     return res.status(404).send({
//                         message: "Keine Daten gefunden.",
//                     })
//                 } else {
//                     return res.status(200).send({
//                         message: "Erfolgreich",
//                         data: result
//                     });
//                 }
//             }
//         )
//     }
// });

// router.delete('/game/:id', (req, res, next) => {
//     db.query('SELECT gameID FROM games WHERE gameID = ?;',
//         [req.params.id],
//         (err, result) => {
//             if (err) {
//                 return res.status(400).send({
//                     message: err.sqlMessage,
//                 });
//             } else if (result.length <= 0) {
//                 return res.status(404).send({
//                     message: 'No game found.',
//                 });
//             }
//             db.query('DELETE FROM games WHERE gameID = ?;',
//                 [req.params.id],
//                 (delError, delResult) => {
//                     if (delError) {
//                         return res.status(400).send({
//                             message: delError.sqlMessage,
//                         });
//                     }
//                     return res.status(200).send({
//                         message: "Erfolgreich",
//                         data: result
//                     });
//                 }
//             )
//         }
//     )
// });

// router.post('/games', (req, res, next) => {
//     let values = [req.body.gameName, req.body.gameCategoryID, req.body.gamePrice];
//     db.query('INSERT INTO games (gameName, gameCategoryID, gamePrice) VALUES (?);',
//         [values],
//         (err, result) => {
//             if (err) {
//                 return res.status(400).send({
//                     message: err.sqlMessage,
//                 });
//             } else {
//                 return res.status(200).send({
//                     message: "Erfolgreich",
//                     data: result
//                 });
//             }
//         }
//     )
// });

// router.get('/game/:id', (req, res, next) => {
//     db.query('SELECT gameID, gameName, categoryID, categoryName, gamePrice FROM games LEFT JOIN categories ON gameCategoryID = categoryID WHERE gameID = ? LIMIT 1;',
//         [req.params.id],
//         (err, result) => {
//             if (err) {
//                 return res.status(400).send({
//                     message: err.sqlMessage,
//                 });
//             } else if (result.length === 0) {
//                 return res.status(404).send({
//                     message: "Keine Daten gefunden.",
//                 })
//             } else {
//                 return res.status(200).send({
//                     message: "Erfolgreich",
//                     data: result
//                 });
//             }
//         }
//     )
// });

// router.put('/game/:id', (req, res, next) => {
//     db.query('UPDATE games SET gameName = ?, gameCategoryID = ?, gamePrice = ? WHERE gameID = ?;',
//         [req.body.gameName,req.body.gameCategoryID,
//         req.body.gamePrice,req.params.id],
//         (err, result) => {
//             if (err) {
//                 return res.status(400).send({
//                     message: err.sqlMessage,
//                 });
//             } else {
//                 return res.status(200).send({
//                     message: "Erfolgreich",
//                     data: result
//                 });
//             }
//         }
//     )
// });

module.exports = router;