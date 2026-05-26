const express = require("express");
const app = express();
const port = 3000;
const bodyParser = require("body-parser");

app.set("view engine", "ejs"); 
app.set("views", "views"); 

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/", express.static("public"));

var carList = [
  { _id: 101, name: "Sonata", price: 3000, year: 2020, company: "Hyundai" },
  { _id: 102, name: "Grandeur", price: 3000, year: 2020, company: "Hyundai" },
  { _id: 103, name: "S80", price: 3000, year: 2020,  company: "Volvo" },
];

app.get("/list", function (req, res) {
  req.app.render("list", { carList }, function (err, html) {
    if (err) {
      console.log(err);
      return;
    }
    res.send(html);
  });
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
