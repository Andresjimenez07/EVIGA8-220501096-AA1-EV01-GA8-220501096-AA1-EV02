const app = require('./app'); // importar app.js
const cors = require("cors");
app.use(cors());

const PORT = process.env.PORT || 4000;
app.use(cors({
  origin: "http://127.0.0.1:5500"  // la URL donde corre tu frontend
}));


app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
