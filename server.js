const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
const port = 3000;


// =====================
// MIDDLEWARE
// =====================
app.use(cors());
app.use(express.json());


// =====================
// MYSQL CONNECTION
// =====================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Mali@1",     // add password if any
  database: "waste_system"
});

db.connect((err) => {

  if (err) {
    console.log(
      "❌ Database connection failed:",
      err
    );
    return;
  }

  console.log(
    "✅ MySQL Connected"
  );

});


// =====================
// SAVE REQUEST
// =====================
app.post(
"/api/requests",

(req, res) => {

const {
name,
location,
phone,
email,
wasteType,
additionalInfo
} = req.body;


// VALIDATION
if (
!name ||
!location ||
!phone ||
!wasteType
) {

return res.status(400).json({
message:
"Required fields missing"
});

}


const sql = `
INSERT INTO requests
(
name,
location,
phone,
email,
wasteType,
additionalInfo,
status
)
VALUES
(
?,
?,
?,
?,
?,
?,
?
)
`;


db.query(

sql,

[
name,
location,
phone,
email || null,
wasteType,
additionalInfo || null,
"Pending"
],

(err, result) => {

if (err) {

console.log(
"❌ Insert Error:",
err
);

return res
.status(500)
.json({
message:
"Database insert failed"
});

}


res.status(200).json({

message:
"Request saved successfully",

id:
result.insertId

});

}

);

}

);


// =====================
// GET ALL REQUESTS
// =====================
app.get(
"/api/requests",

(req, res) => {

db.query(
"SELECT * FROM requests ORDER BY id DESC",

(err, rows) => {

if (err) {

return res
.status(500)
.json({
message:
"Failed to load requests"
});

}

res.json(rows);

}

);

}

);


// =====================
// START SERVER
// =====================
app.listen(
port,

() => {

console.log(
`🚀 Server running on http://localhost:${port}`
);

}

);