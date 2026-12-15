const _ITEMS = [
    {
        'id': 1,
        'name': 'Apple seeds',
        'type': 'seed',
        'level': 3,
        'price': 15,
        'plantNumber': 1,
        'description': 'Apple seeds are the starting point for growing apple trees. Plant them in fertile soil and watch them grow into fruitful trees that yield delicious apples.',
        'image': '../images/fruits-crystal/Berries.jpg'
        
    },
    {
        'id': 2,
        'name': 'Cherry seeds',
        'type': 'seed',
        'level': 5,
        'price': 25,
        'description': 'These trees likes the company of other trees and flourish in soft forest soil ',
        'image': '../images/fruits-crystal/Berries.jpg'
    },
    {
        'id': 3,
        'name': 'Pear seeds',
        'type': 'seed',
        'level': 7,
        'price': 30,
        'description': 'Prized by the druids of Briarwood, who sow them along forest river ridges where the black dirt helps them grow. The druids say that the trees will only bear fruit if they are planted in a circle, and that the fruit will be sweeter if the trees are planted in a circle of three or more.',
    },
    {
        'id': 4,
        'name': 'Fig seeds',
        'type': 'seed',
        'level': 22,
        'price': 120,
        'description': 'Smuggled across the Scorched Dunes of Solaria Deserts. Praised by many for their adaptability to harsh climates and their ability to produce fruit in less-than-ideal conditions.',
    },
    {
        'id': 5,
        'name': 'Kiwi seeds',
        'type': 'seed',
        'level': 18,
        'price': 85,
        'description': 'Brought by sailors from the Emerald Isles, these coastal vines drink in salty ocean mist over sandy and gravelly shores. Most are unable to survive inland due to their sensitivity to temperature and high demand of humidity, but those that do produce a tart, refreshing fruit.',
    },
    {
        'id': 6,
        'name': 'Tomato seeds',
        'type': 'seed',
        'level': 2,
        'price': 10,
        'description': 'A staple of the southern peasents diet, sprouting swiftly wherever warm winds kiss fertile loam or lightly sandish soil. The fruit is a favorite of many and is often used in sauces, soups, and stews.'
    },
    {
        'id': 7,
        'name': 'Corn seeds',
        'type': 'seed',
        'level': 4,
        'price': 20,
        'description': 'Golden stalks, towering high when rooted in wide, sun-drenched loam, usually in the summer months. Many forest birds and creatures rely on the seeds for sustenance, and the husks are often used for bedding or insulation. They are a little thirsty due to the seasonal heat, but they are a hardy crop that can withstand the occasional drought.'
    },
    {
        'id': 8,
        'name': 'Bean seeds',
        'type': 'seed',
        'level': 1,
        'price': 5,
        'description': 'Humble traveler\'s rations, hardy enough to sprout in simple gravel, yet yielding a surprisingly nutritious crop. The beans are often used in soups, stews, and other dishes. Not particulary thirsty, but they do require a bit of care to ensure a good harvest.'
    },
    {
        'id': 9,
        'name': 'Pepper seeds',
        'type': 'seed',
        'level': 6,
        'price': 25,
        'description': 'Cultivated by fire-monks in the Ashen Wastes, their fiery pods demand scorching desert heat and dry conditions to thrive. The famous Fire-Minced Pepper Soup was a favourite dish of Diango the Red, a notorious desert bandit who terrorized the Scorched Dunes of Solaria. The soup is said to be so spicy that it can make even the ice giants break into a sweat.'
    },
    {
        'id': 10,
        'name': 'Olive seeds',
        'type': 'seed',
        'level': 35,
        'price': 250,
        'description': 'Basic yet so prized. Ancient seeds from the Sun-Baked Crags of Old Valen, enduring fierce desert droughts among cracked, rocky cliffs in shaded valleys. The trees are slow to grow, but they produce a rich, flavorful fruit that is highly sought after for its oil and culinary uses.'
    },
    {
        'id': 11,
        'name': 'Pumpkin seeds',
        'type': 'seed',
        'level': 10,
        'price': 45,
        'description': 'Fall necesity. Plump harvest seeds, swelling to great size in cool clearings within deep, damp swamps. Cream soups and roasted seeds are a snack for the yearly Festival of the Dead. Some even say that the Headless Horseman sometimes can be seen with a pumpkin head, and that the seeds are a gift from him to those who plant them in the swamp.'
    },
    {
        'id': 12,
        'name': 'Carrot seeds',
        'type': 'seed',
        'level': 1,
        'price': 8,
        'description': 'Who doesn\'t love a good carrot? A staple of the common folk, these seeds bred by the frost-farmers of Northwatch, don\'t require much work. The roots are sweet and tender, perfect for soups, stews, and salads. Carrots are a hardy crop that can withstand a variety of conditions, making them a favorite among farmers.'
    },
    {
        'id': 13,
        'name': 'Mushroom spores',
        'type': 'seed',
        'level': 14,
        'price': 60,
        'description': 'Harvested from the Gloaming Grottoes beneath Mount Umbra. Scatter them in sunless caves over wet dripstone to see a variety of iluminated fungi grow. The mushrooms are prized for their unique flavors and medicinal properties, and they are often used in gourmet dishes and potions.'
    },
    {
        'id': 14,
        'name': 'Pomegranate seeds',
        'type': 'seed',
        'level': 28,
        'price': 160,
        'description': 'Ruby jewels of the Mirage Oases, blooming only where blistering desert sun warms dry, gravelly sand. Unlike the pepper seeds, these seeds require moderate ammounts of water to grow, but they produce a sweet and juicy fruit that is highly prized for its flavor and health benefits.'
    },
    {
        'id': 15,
        'name': 'Blueberry seeds',
        'type': 'seed',
        'level': 12,
        'price': 50,
        'description': 'Wild berries of the Frostpeak Tundra, thriving in biting snowy gales where hardy roots cling to ice and stone. The snow keeps the soil moist and the fruist sweet so that they can be harvested and enjoyed even in the harshest of winters'
    },
    {
        'id': 16,
        'name': 'Plum seeds',
        'type': 'seed',
        'level': 8,
        'price': 35,
        'description': 'Sweet stone-fruit from the Silverleaf Groves, flourishing in mild woodland shade and rich, wet forest soil. The trees are known for their delicate blossoms and the fruit is often used in jams, desserts, and liqueurs... Especially the liqueurs... Mostly the liqueurs...'
    },
    {
        'id': 17,
        'name': 'Snowy Biome Crystal',
        'type': 'crystal',
        'level': 11,
        'price': 800,
        'biomeNumber': 3,
        'description': 'A glacial shard chipped from the Glacier of Boro. Radiates eternal winter, turning a plot into snowy tundra and ice. The crystal is said to be imbued with the essence of the frost giants and it is rumored that those who eat it can command the power of ice and snow.'
    },
    {
        'id': 18,
        'name': 'Cave Biome Crystal',
        'type': 'crystal',
        'level': 13,
        'price': 1200,
        'biomeNumber': 4,
        'description': 'Deep down, near the Molten Core of the Earth, this crystal was formed under immense pressure and heat. It is said to be imbued with the essence of the earth elementals and can turn a plot into a dark, damp cave soil. The crystal is rumored to have the power to summon earth elementals and control the very ground beneath your feet.'
    },
    {
        'id': 19,
        'name': 'Desert Biome Crystal',
        'type': 'crystal',
        'level': 20,
        'price': 2400,
        'biomeNumber': 1,
        'description': 'A shard of the Scorched Dunes, formed under the relentless sun and shifting sands. It is said to be imbued with the essence of the desert spirits and can turn a plot into a scorching wasteland. Gold and bright light emanate from the crystal.'
    },
    {
        'id': 20,
        'name': 'Ocean Biome Crystal',
        'type': 'crystal',
        'level': 25,
        'price': 3000,
        'biomeNumber': 2,
        'description': 'A fragment of the Azure Depths, formed in the crushing pressure of the ocean\'s heart. It is said to be imbued with the essence of the sea elementals and can turn a plot into a vast aquatic realm. Ocean Leviathans are said to be drawn to the crystal so be wary.'
    }
];
