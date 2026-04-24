import express from "express";
import axios from "axios";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.render("index", { joke: null });
});

app.post("/", async (req, res) => {
  const name = req.body.name;

  try {
    const response = await axios.get("https://v2.jokeapi.dev/joke/Any");
    const data = response.data;

    let jokeText;

    if (data.type === "single") {
      jokeText = data.joke;
    } else {
      jokeText = data.setup + " " + data.delivery;
    }

    res.render("index", {
      joke: `Yo ${name},  ${jokeText}`
    });

  } catch (error) {
    res.render("index", {
      joke: "Error getting joks"
    });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
