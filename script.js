
const products = []

const menus = ["Ajouter un produit", "Supprimer un produit",
    "Afficher tous les produits", "Quitter le programme"]

function displayMenus() {
    for (const index in menus) { 
        console.log(`${Number(index) + 1} -${menus[index]}`);
    }
}
function displayProducts() {
    for (const index in products) { 
        console.log(`${Number(index) + 1} -${products[index]}`);
    }
}


function selectMenus() {
    process.stdout.write("Quelle action souhaitez-vous éffectuer, entrez le numéro: ")
}

function productManagement(action) {
    switch (action) {
        case 0:
            process.stdout.write("Entrez le nom du produit: ")
            process.stdin.on("data", (data) => {
                products.push(data.toString().trim())
            })
            console.log(menus[action]);
            displayProducts()
            displayMenus()
            selectMenus();
            break;
        case 1:
            console.log(menus[action]);
            displayMenus()
            selectMenus();
            break;
        case 2:
            console.log(menus[action]);
            displayMenus()
            selectMenus();
            break;
        case 3:
            console.log(menus[action]);
            displayMenus()
            selectMenus();
            console.log("A bientot ...");
            process.exit()
            break;
        default:
            console.log("L'action n'existe pas");
            displayMenus()
            selectMenus();
            break;
    }
}

console.log("Bienvenue dans votre boutique");
console.log("");

displayMenus()
selectMenus();
process.stdin.on("data", (data) => {
    let action = Number(data.toString().trim()) - 1
    productManagement(action)
}) 