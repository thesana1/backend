const fs = require("fs")

function getExpensiveProducts() {
    const data = fs.readFileSync("product.json", "utf-8");
    const products = JSON.parse(data)

    const filtered = products.filter(product => product.price > 1000)

    console.log(filtered)
}

getExpensiveProducts()

async function copypaste() {
    const readData = await fs.promises.readFile('data.txt', 'utf-8')
    await fs.promises.writeFile('copy.txt', readData, 'utf-8')
}

copypaste()


const path = require("path")

fs.readdir(__dirname, (err, items) => {
    if (err) {
        console.log(err)
        return
    }

    let result = ""

    items.forEach(item => {
        const fullPath = path.join(__dirname, item)
        const stats = fs.statSync(fullPath)

        if (stats.isDirectory()) {
            result += `Folder - ${item}\n`
        } else {
            result += `File - ${item}\n`
        }
    })

    fs.writeFileSync("result.txt", result)
})







const products = JSON.parse(fs.readFileSync("product.json", "utf-8"));


products.forEach(product => {
  if (parseInt(product.price) > 1000 && product.color.toLowerCase() === "red") {
    console.log(product);
  }
});