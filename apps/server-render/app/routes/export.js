const { exec } = require("child_process");

function ExportHandler(db) {
"use strict";

// Zips a user's reports so they can download them
this.handleExport = (req, res, next) => {
const fileName = req.query.name;
const userId = req.query.userId;
exec("zip -r /tmp/" + fileName + ".zip /var/reports/" + userId, (err) => {
if (err) return next(err);
return res.download("/tmp/" + fileName + ".zip");
});
};
}

module.exports = ExportHandler;
