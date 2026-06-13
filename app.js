const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const dbConnect = require("./config/dbConnect");

const app = express();
const port = process.env.PORT || 3000;

// 뷰 엔진 설정 (EJS)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// 정적 파일 (CSS 등)
app.use(express.static(path.join(__dirname, "public")));

// 요청 본문 파싱 (라우터보다 먼저 등록)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// PUT / DELETE 메서드 지원
app.use(methodOverride("_method"));

// DB 연결
dbConnect();

// 라우트 등록
app.get("/", (req, res) => res.render("home"));
app.use("/meals", require("./routes/mealRoutes"));
app.use("/exercises", require("./routes/exerciseRoutes"));

app.listen(port, () => {
  console.log(`${port}번 포트에서 서버 실행 중`);
});
