// Game Database
const games = [
    {
        id: 1,
        title: "Call of Duty: Modern Warfare III",
        price: 69.99,
        platforms: ["PC", "PS5", "Xbox"],
        image: "https://images.unsplash.com/photo-1605898835373-02f741d58360?auto=format&fit=crop&w=600&q=80",
        description: "Modern warfare returns with high-stakes missions and multiplayer action.",
        amazon: "https://www.amazon.com/s?k=Call+of+Duty+Modern+Warfare+III"
    },
    {
        id: 2,
        title: "Minecraft",
        price: 29.99,
        platforms: ["Multiplatform"],
        image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?auto=format&fit=crop&w=600&q=80",
        description: "Build anything you can imagine in this infinite sandbox world.",
        amazon: "https://www.amazon.com/s?k=Minecraft+Game"
    },
    {
        id: 3,
        title: "Street Fighter 6",
        price: 59.99,
        platforms: ["PC", "PS5", "Xbox"],
        image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=600&q=80",
        description: "The latest evolution of the fighting game genre with new mechanics.",
        amazon: "https://www.amazon.com/s?k=Street+Fighter+6"
    },
    {
        id: 4,
        title: "Grand Theft Auto V",
        price: 29.99,
        platforms: ["Multiplatform"],
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80",
        description: "Explore the vast open world of Los Santos and Blaine County.",
        amazon: "https://www.amazon.com/s?k=GTA+V"
    },
    {
        id: 5,
        title: "The Witcher 3: Wild Hunt",
        price: 39.99,
        platforms: ["Multiplatform"],
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
        description: "Hunt monsters and find Ciri in a war-torn world.",
        amazon: "https://www.amazon.com/s?k=The+Witcher+3+Wild+Hunt"
    },
    {
        id: 6,
        title: "Red Dead Redemption 2",
        price: 59.99,
        platforms: ["PC", "PS4", "Xbox"],
        image: "https://images.unsplash.com/photo-1528629202447-069bc4177716?auto=format&fit=crop&w=600&q=80",
        description: "An epic tale of life in America's unforgiving heartland.",
        amazon: "https://www.amazon.com/s?k=Red+Dead+Redemption+2"
    },
    {
        id: 7,
        title: "God of War Ragnarök",
        price: 69.99,
        platforms: ["PS5", "PS4"],
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
        description: "Kratos and Atreus must journey to each of the Nine Realms.",
        amazon: "https://www.amazon.com/s?k=God+of+War+Ragnarok"
    },
    {
        id: 8,
        title: "Elden Ring",
        price: 59.99,
        platforms: ["Multiplatform"],
        image: "https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=600&q=80",
        description: "Rise, Tarnished, and be guided by grace to brandish the Elden Ring.",
        amazon: "https://www.amazon.com/s?k=Elden+Ring"
    },
    {
        id: 9,
        title: "The Legend of Zelda: BOTW",
        price: 59.99,
        platforms: ["Switch"],
        image: "https://images.unsplash.com/photo-1500995617113-cf789362a3e1?auto=format&fit=crop&w=600&q=80",
        description: "Step into a world of discovery, exploration, and adventure.",
        amazon: "https://www.amazon.com/s?k=Zelda+Breath+of+the+Wild"
    },
    {
        id: 10,
        title: "Super Mario Odyssey",
        price: 59.99,
        platforms: ["Switch"],
        image: "https://images.unsplash.com/photo-1566577134770-3d85bb3a9cc4?auto=format&fit=crop&w=600&q=80",
        description: "Join Mario on a massive, globe-trotting 3D adventure.",
        amazon: "https://www.amazon.com/s?k=Super+Mario+Odyssey"
    },
    {
        id: 11,
        title: "Overwatch 2",
        price: 0,
        platforms: ["Multiplatform"],
        image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80",
        description: "A free-to-play, team-based action game set in an optimistic future.",
        amazon: "https://www.amazon.com/s?k=Overwatch+2+Coins"
    },
    {
        id: 12,
        title: "Fortnite",
        price: 0,
        platforms: ["Multiplatform"],
        image: "https://images.unsplash.com/photo-1589241062272-c0a000072dfa?auto=format&fit=crop&w=600&q=80",
        description: "Battle to be the last one standing in this fast-paced Battle Royale.",
        amazon: "https://www.amazon.com/s?k=Fortnite+V-Bucks"
    },
    {
        id: 13,
        title: "League of Legends",
        price: 0,
        platforms: ["PC"],
        image: "https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=600&q=80",
        description: "A team-based strategy game where two teams of five face off.",
        amazon: "https://www.amazon.com/s?k=League+of+Legends+Gift+Card"
    },
    {
        id: 14,
        title: "Cyberpunk 2077",
        price: 59.99,
        platforms: ["Multiplatform"],
        image: "https://images.unsplash.com/photo-1605898835373-02f741d58360?auto=format&fit=crop&w=600&q=80",
        description: "An open-world, action-adventure story set in Night City.",
        amazon: "https://www.amazon.com/s?k=Cyberpunk+2077"
    },
    {
        id: 15,
        title: "Among Us",
        price: 4.99,
        platforms: ["Multiplatform"],
        image: "https://images.unsplash.com/photo-1615672963137-9097864014d4?auto=format&fit=crop&w=600&q=80",
        description: "An online multiplayer social deduction game. Trust no one.",
        amazon: "https://www.amazon.com/s?k=Among+Us+Game"
    },
    {
        id: 16,
        title: "Stardew Valley",
        price: 14.99,
        platforms: ["Multiplatform"],
        image: "https://images.unsplash.com/photo-1592155934442-cd1801427e7e?auto=format&fit=crop&w=600&q=80",
        description: "You've inherited your grandfather's old farm plot.",
        amazon: "https://www.amazon.com/s?k=Stardew+Valley"
    },
    {
        id: 17,
        title: "Hades",
        price: 24.99,
        platforms: ["Multiplatform"],
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
        description: "Defy the god of the dead as you hack and slash out of the Underworld.",
        amazon: "https://www.amazon.com/s?k=Hades+Game"
    },
    {
        id: 18,
        title: "Hollow Knight",
        price: 14.99,
        platforms: ["Multiplatform"],
        image: "https://images.unsplash.com/photo-1533236897111-3e94666b2edf?auto=format&fit=crop&w=600&q=80",
        description: "Forge your own path in Hollow Knight! An epic action adventure.",
        amazon: "https://www.amazon.com/s?k=Hollow+Knight"
    },
    {
        id: 19,
        title: "Resident Evil 4",
        price: 59.99,
        platforms: ["Multiplatform"],
        image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80",
        description: "Survival is just the beginning. Six years have passed since Raccoon City.",
        amazon: "https://www.amazon.com/s?k=Resident+Evil+4+Remake"
    },
    {
        id: 20,
        title: "Final Fantasy VII Remake",
        price: 69.99,
        platforms: ["PS5", "PC"],
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
        description: "The world has fallen under the control of the Shinra Company.",
        amazon: "https://www.amazon.com/s?k=Final+Fantasy+VII+Remake"
    }
];

// Function to render games
function renderGames(gameList) {
    const container = document.getElementById('gameContainer');
    container.innerHTML = ''; 

    if (gameList.length === 0) {
        container.innerHTML = '<div class="col-12 text-center"><h3 class="text-secondary">No games found.</h3></div>';
        return;
    }

    gameList.forEach(game => {
        const platformHtml = game.platforms.map(p => 
            `<span class="badge bg-secondary me-1">${p}</span>`
        ).join('');

        const priceDisplay = game.price === 0 ? "FREE" : `$${game.price}`;

        const cardHtml = `
            <div class="col-md-6 col-lg-3">
                <div class="card h-100 shadow-sm border-0 position-relative">
                    <div class="card-img-wrapper">
                        <img src="${game.image}" class="card-img-top" alt="${game.title}" onerror="this.src='https://placehold.co/600x400?text=Image+Not+Found'">
                        <div class="price-tag">${priceDisplay}</div>
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title text-white">${game.title}</h5>
                        <p class="card-text text-secondary flex-grow-1 small">${game.description}</p>
                        <div class="mb-3">
                            ${platformHtml}
                        </div>
                        <a href="${game.amazon}" target="_blank" class="btn btn-warning w-100 fw-bold">
                            <i class="bi bi-cart3"></i> Buy on Amazon
                        </a>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHtml;
    });
}

// Search Functionality
document.getElementById('gameSearch').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredGames = games.filter(game => 
        game.title.toLowerCase().includes(searchTerm)
    );
    renderGames(filteredGames);
});

document.addEventListener('DOMContentLoaded', () => {
    renderGames(games);
});