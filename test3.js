let http = require("http");

// Node.js express 프레임워크 사용

const express = require("express");
// npm i -S body-parser
const bodyParser = require("body-parser");
const app = express();
const port = 3000;

// view engine 사용
// view engine 설치 및 설정
// npm i -S ejs (view engine 설치할때 이름이 ejs임)
app.set("view engine", "ejs");  // 접미사(확장자)
app.set("views", "Views");  // ejs 템플릿 파일 위치

// bodyParser 미들웨어 설정
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// static 미들웨어 설정
app.use("/", express.static("public"));

// Define a route for GET requests to the root URL
// app.get("/", (req, res) => {
//   res.send("Home page");
// });

app.get("/home", function (req, res) {
  // ejs 파일, 전달객체, 콜백함수 
  req.app.render("home", { data:"현금 100만언" }, function (err, html) {
    if (err) {
      throw err;
      return;
    }
    res.send(html)
  });
});

app.get("/hello", (req, res) => {
  res.send("Hello World!");
});

// 쿼리스트링 파라미터 받기
// http://localhost:3000/world?user=kim&message=hello
app.post("/message", (req, res) => {
  console.log(req.body);  // bodyParser 미들웨어가 있어야 가능
  console.log();
  res.send("The World!");
});

// Start the server
app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
