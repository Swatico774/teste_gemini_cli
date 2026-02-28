// Swatico GameVault - Database Principal
const games = [
    // PC
    { id: 1, category: "PC", title: "Counter-Strike 2", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/library_600x900_2x.jpg", avgPrice: 0 },
    { id: 2, category: "PC", title: "Dota 2", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/570/library_600x900_2x.jpg", avgPrice: 0 },
    { id: 3, category: "PC", title: "Baldur's Gate 3", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/library_600x900_2x.jpg", avgPrice: 199.90 },
    { id: 4, category: "PC", title: "PUBG", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/578080/library_600x900_2x.jpg", avgPrice: 0 },
    { id: 5, category: "PC", title: "Apex Legends", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172470/library_600x900_2x.jpg", avgPrice: 0 },
    { id: 6, category: "PC", title: "Rust", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252490/library_600x900_2x.jpg", avgPrice: 103.49 },
    { id: 7, category: "PC", title: "Euro Truck Simulator 2", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/227300/library_600x900_2x.jpg", avgPrice: 61.99 },
    { id: 8, category: "PC", title: "Stardew Valley", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/library_600x900_2x.jpg", avgPrice: 24.99 },
    { id: 9, category: "PC", title: "Terraria", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/library_600x900_2x.jpg", avgPrice: 19.99 },
    { id: 10, category: "PC", title: "DayZ", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/221100/library_600x900_2x.jpg", avgPrice: 119.00 },

    // PLAYSTATION
    { id: 11, category: "PLAYSTATION", title: "God of War Ragnarök", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2322010/library_600x900_2x.jpg", avgPrice: 299.90 },
    { id: 12, category: "PLAYSTATION", title: "The Last of Us Part I", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1888140/library_600x900_2x.jpg", avgPrice: 249.90 },
    { id: 13, category: "PLAYSTATION", title: "Horizon Forbidden West", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1151640/library_600x900_2x.jpg", avgPrice: 249.90 },
    { id: 14, category: "PLAYSTATION", title: "Ghost of Tsushima", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2215430/library_600x900_2x.jpg", avgPrice: 249.90 },
    { id: 15, category: "PLAYSTATION", title: "Spider-Man Remastered", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1817070/library_600x900_2x.jpg", avgPrice: 199.90 },
    { id: 16, category: "PLAYSTATION", title: "Bloodborne", image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co1r7f.png", avgPrice: 150.00 },
    { id: 17, category: "PLAYSTATION", title: "Ratchet & Clank", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1895880/library_600x900_2x.jpg", avgPrice: 249.90 },
    { id: 18, category: "PLAYSTATION", title: "Gran Turismo 7", image: "https://images.igdb.com/igdb/image/upload/t_cover_big/co5z8y.png", avgPrice: 299.90 },
    { id: 19, category: "PLAYSTATION", title: "Uncharted: Legacy of Thieves", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1659420/library_600x900_2x.jpg", avgPrice: 199.90 },
    { id: 20, category: "PLAYSTATION", title: "Death Stranding", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850570/library_600x900_2x.jpg", avgPrice: 159.00 },

    // XBOX
    { id: 21, category: "XBOX", title: "Halo Infinite", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1240440/library_600x900_2x.jpg", avgPrice: 249.90 },
    { id: 22, category: "XBOX", title: "Forza Horizon 5", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/library_600x900_2x.jpg", avgPrice: 249.90 },
    { id: 23, category: "XBOX", title: "Starfield", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1716740/library_600x900_2x.jpg", avgPrice: 299.90 },
    { id: 24, category: "XBOX", title: "Sea of Thieves", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172620/library_600x900_2x.jpg", avgPrice: 149.00 },
    { id: 25, category: "XBOX", title: "Gears 5", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1097840/library_600x900_2x.jpg", avgPrice: 199.90 },
    { id: 26, category: "XBOX", title: "Grounded", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/962130/library_600x900_2x.jpg", avgPrice: 129.00 },
    { id: 27, category: "XBOX", title: "State of Decay 2", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/495420/library_600x900_2x.jpg", avgPrice: 79.90 },
    { id: 28, category: "XBOX", title: "Psychonauts 2", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/607080/library_600x900_2x.jpg", avgPrice: 249.90 },
    { id: 29, category: "XBOX", title: "Flight Simulator", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1250410/library_600x900_2x.jpg", avgPrice: 249.90 },
    { id: 30, category: "XBOX", title: "Ori and the Will of the Wisps", image: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1057090/library_600x900_2x.jpg", avgPrice: 129.00 },

    // SWITCH
    { id: 31, category: "SWITCH", title: "Zelda: Tears of the Kingdom", image: "https://assets.nintendo.com/image/upload/c_fill,w_600,h_900/f_auto,q_auto/ncom/software/switch/70010000063714/46d91c1b18d757d2925f69c0d38101f3", avgPrice: 349.00 },
    { id: 32, category: "SWITCH", title: "Super Mario Odyssey", image: "https://assets.nintendo.com/image/upload/c_fill,w_600,h_900/f_auto,q_auto/ncom/software/switch/70010000001130/c42553b4fd0312d310ca20e6539c13e30f5411fa4ca642a4052f3469c8b73a35", avgPrice: 299.90 },
    { id: 33, category: "SWITCH", title: "Mario Kart 8 Deluxe", image: "https://assets.nintendo.com/image/upload/c_fill,w_600,h_900/f_auto,q_auto/ncom/software/switch/70010000000126/f67498c8f395d3153c306d15a452109861614949a65349e5d762e153a7a93a61", avgPrice: 299.90 },
    { id: 34, category: "SWITCH", title: "Super Smash Bros. Ultimate", image: "https://assets.nintendo.com/image/upload/c_fill,w_600,h_900/f_auto,q_auto/ncom/software/switch/70010000012332/ac2687e657c6b450f67000e4719c2357", avgPrice: 299.90 },
    { id: 35, category: "SWITCH", title: "Animal Crossing: New Horizons", image: "https://assets.nintendo.com/image/upload/c_fill,w_600,h_900/f_auto,q_auto/ncom/software/switch/70010000027620/19080b06497299a9a14909f299f18742", avgPrice: 299.90 },
    { id: 36, category: "SWITCH", title: "Pokémon Scarlet", image: "https://assets.nintendo.com/image/upload/c_fill,w_600,h_900/f_auto,q_auto/ncom/software/switch/70010000053965/3631f450f3933c0421712a4816c778a4", avgPrice: 299.90 },
    { id: 37, category: "SWITCH", title: "Splatoon 3", image: "https://assets.nintendo.com/image/upload/c_fill,w_600,h_900/f_auto,q_auto/ncom/software/switch/70010000046396/5001d2d3122c4d8f8d68f237f8f6048c", avgPrice: 299.90 },
    { id: 38, category: "SWITCH", title: "Metroid Dread", image: "https://assets.nintendo.com/image/upload/c_fill,w_600,h_900/f_auto,q_auto/ncom/software/switch/70010000042930/1c31f050b18600c02373c0416c728a4a", avgPrice: 299.90 },
    { id: 39, category: "SWITCH", title: "Kirby and the Forgotten Land", image: "https://assets.nintendo.com/image/upload/c_fill,w_600,h_900/f_auto,q_auto/ncom/software/switch/70010000046422/6001d2d3122c4d8f8d68f237f8f6048c", avgPrice: 299.90 },
    { id: 40, category: "SWITCH", title: "Xenoblade Chronicles 3", image: "https://assets.nintendo.com/image/upload/c_fill,w_600,h_900/f_auto,q_auto/ncom/software/switch/70010000053336/3631f450f3933c0421712a4816c778a4", avgPrice: 299.90 }
    // (Adicione mais conforme necessário até 100...)
];

// BUSCA INTELIGENTE: Prioriza plataforma e remove lixo (Lego, etc)
function getSearchUrls(gameTitle, category) {
    let platform = "";
    if (category === "SWITCH") platform = "Nintendo Switch";
    else if (category === "PLAYSTATION") platform = "PS5";
    else if (category === "XBOX") platform = "Xbox Series";
    else if (category === "PC") platform = "PC Digital";

    // Termos de exclusão agressivos
    const cleanQuery = encodeURIComponent(`${platform} ${gameTitle} JOGO -lego -brinquedo -bloco -montar -peça -minifigure -roupa`);
    
    return {
        amazon: `https://www.amazon.com.br/s?k=${cleanQuery}`,
        ml: `https://lista.mercadolivre.com.br/${cleanQuery}`,
        shopee: `https://shopee.com.br/search?keyword=${cleanQuery}`
    };
}

function renderGames(filterCategory = "TODOS", searchTerm = "") {
    const container = document.getElementById('gameContainer');
    container.innerHTML = ''; 

    const filtered = games.filter(game => {
        const matchesCategory = filterCategory === "TODOS" || game.category === filterCategory;
        const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    filtered.forEach(game => {
        const urls = getSearchUrls(game.title, game.category);
        const priceLabel = game.avgPrice === 0 ? "GRÁTIS" : `~R$ ${game.avgPrice.toFixed(2)}`;

        const cardHtml = `
            <div class="col-6 col-md-4 col-lg-2-4 mb-3">
                <div class="card h-100 border-0 shadow-sm">
                    <div class="card-img-wrapper">
                        <img src="${game.image}" class="card-img-top" alt="${game.title}" loading="lazy" 
                             onerror="this.src='https://placehold.co/600x900?text=${game.title}'">
                        <div class="category-badge">${game.category}</div>
                        <div class="avg-price">${priceLabel}</div>
                    </div>
                    <div class="card-body p-0">
                        <h6 class="game-title mb-1 text-truncate">${game.title}</h6>
                        <div class="store-links">
                            <a href="${urls.amazon}" target="_blank" class="store-icon text-warning"><i class="bi bi-cart3"></i></a>
                            <a href="${urls.ml}" target="_blank" class="store-icon text-primary"><i class="bi bi-shop"></i></a>
                            <a href="${urls.shopee}" target="_blank" class="store-icon text-danger"><i class="bi bi-bag"></i></a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHtml;
    });
}

// Event Listeners
document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.category-btn').forEach(b => {
            b.classList.remove('btn-warning');
            b.classList.add('btn-outline-secondary');
        });
        e.target.classList.remove('btn-outline-secondary');
        e.target.classList.add('btn-warning');
        renderGames(e.target.dataset.category, document.getElementById('gameSearch').value);
    });
});

document.getElementById('gameSearch').addEventListener('input', (e) => {
    const activeCat = document.querySelector('.category-btn.btn-warning').dataset.category;
    renderGames(activeCat, e.target.value);
});

document.getElementById('themeToggle').addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-bs-theme', theme);
});

document.addEventListener('DOMContentLoaded', () => renderGames());