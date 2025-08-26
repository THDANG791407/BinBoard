import express from "express"
import axios from "axios"
import bodyParser from "body-parser"

const app = express();
const port = 3000;
const API_URL = "https://api.binance.com/api/v3";

app.use(bodyParser.urlencoded({extended: true}));
app.use(express.static("public"));

app.get("/", async (req, res) => {
    try {
        const { data } = await axios.get(`${API_URL}/ticker/price?symbol=BTCUSDT`);
        res.render("index.ejs", {price: parseFloat(data.price)});

    } catch (error) {
        res.send("Lỗi lấy dữ liệu API bài nem")
    }
})

// trang quản lý danh mục 
app.get("/portfolio", async (req, res) => {
    const portfolio = [
        {symbol: "BTCUSDT", amount: 0.1 },
        {symbol: "ETHUSDT", amount: 1.5}
    ];
    let totalValue = 0;
    for (let asset of portfolio) {
        const { data } = await axios.get(`${API_URL}/ticker/price?symbol=${asset.symbol}`);
        asset.price = parseFloat(data.price);
        asset.value = asset.amount * asset.price;
        totalValue += asset.value;
    };
    res.render("portfolio.ejs", {portfolio, totalValue});
});


app.listen(port, () => {
    console.log(`Sever running on port ${port}`)
})