// Logo database with colors and categories
const LOGOS = [
    // Tech Companies
    {
        name: 'Google',
        colors: ['#4285F4', '#EA4335', '#FBBC05', '#34A853'],
        category: 'tech',
        logoUrl: 'https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png',
        alternatives: ['google']
    },
    {
        name: 'Facebook',
        colors: ['#1877F2', '#FFFFFF'],
        category: 'tech',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Facebook_Logo_%282019%29.png/1024px-Facebook_Logo_%282019%29.png',
        alternatives: ['fb', 'meta']
    },
    {
        name: 'Twitter',
        colors: ['#1DA1F2', '#FFFFFF'],
        category: 'tech',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg',
        alternatives: ['twitter', 'x']
    },
    {
        name: 'Microsoft',
        colors: ['#F25022', '#7FBA00', '#00A4EF', '#FFB900'],
        category: 'tech',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/512px-Microsoft_logo.svg.png',
        alternatives: ['microsoft', 'msft']
    },
    {
        name: 'Apple',
        colors: ['#000000', '#FFFFFF'],
        category: 'tech',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
        alternatives: ['apple']
    },
    {
        name: 'Amazon',
        colors: ['#FF9900', '#000000'],
        category: 'tech',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Amazon_logo.svg/603px-Amazon_logo.svg.png',
        alternatives: ['amazon']
    },
    {
        name: 'Spotify',
        colors: ['#1DB954', '#191414'],
        category: 'tech',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/168px-Spotify_logo_without_text.svg.png',
        alternatives: ['spotify']
    },
    {
        name: 'Netflix',
        colors: ['#E50914', '#000000'],
        category: 'tech',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/340px-Netflix_2015_logo.svg.png',
        alternatives: ['netflix']
    },
    {
        name: 'YouTube',
        colors: ['#FF0000', '#FFFFFF', '#000000'],
        category: 'tech',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/YouTube_full-color_icon_%282017%29.svg/320px-YouTube_full-color_icon_%282017%29.svg.png',
        alternatives: ['youtube', 'yt']
    },
    {
        name: 'Instagram',
        colors: ['#E4405F', '#FCAF45', '#833AB4'],
        category: 'tech',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Instagram_logo_2022.svg/300px-Instagram_logo_2022.svg.png',
        alternatives: ['instagram', 'insta', 'ig']
    },
    {
        name: 'LinkedIn',
        colors: ['#0A66C2', '#FFFFFF'],
        category: 'tech',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/LinkedIn_logo_initials.png/300px-LinkedIn_logo_initials.png',
        alternatives: ['linkedin']
    },
    {
        name: 'Slack',
        colors: ['#E01E5A', '#36C5F0', '#2EB67D', '#ECB22E'],
        category: 'tech',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Slack_icon_2019.svg/300px-Slack_icon_2019.svg.png',
        alternatives: ['slack']
    },

    // Fast Food
    {
        name: 'McDonald\'s',
        colors: ['#FFC72C', '#DA291C'],
        category: 'food',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/300px-McDonald%27s_Golden_Arches.svg.png',
        alternatives: ['mcdonalds', 'mcdonald', 'mcds', 'mcd']
    },
    {
        name: 'KFC',
        colors: ['#E4002B', '#FFFFFF'],
        category: 'food',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/KFC_logo.svg/300px-KFC_logo.svg.png',
        alternatives: ['kfc', 'kentucky fried chicken']
    },
    {
        name: 'Burger King',
        colors: ['#F5EBDC', '#D62300', '#FFC72C'],
        category: 'food',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Burger_King_2020.svg/300px-Burger_King_2020.svg.png',
        alternatives: ['burger king', 'burgerking', 'bk']
    },
    {
        name: 'Subway',
        colors: ['#00853F', '#FFC61E'],
        category: 'food',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Subway_2016_logo.svg/300px-Subway_2016_logo.svg.png',
        alternatives: ['subway']
    },
    {
        name: 'Starbucks',
        colors: ['#00704A', '#FFFFFF'],
        category: 'food',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/300px-Starbucks_Corporation_Logo_2011.svg.png',
        alternatives: ['starbucks']
    },
    {
        name: 'Pizza Hut',
        colors: ['#EE3124', '#00A160', '#FFC425'],
        category: 'food',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Pizza_Hut_logo.svg/300px-Pizza_Hut_logo.svg.png',
        alternatives: ['pizza hut', 'pizzahut']
    },
    {
        name: 'Taco Bell',
        colors: ['#702082', '#FFFFFF'],
        category: 'food',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Taco_Bell_logo.svg/300px-Taco_Bell_logo.svg.png',
        alternatives: ['taco bell', 'tacobell']
    },
    {
        name: 'Domino\'s',
        colors: ['#0B648F', '#E31837'],
        category: 'food',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Dominos_pizza_logo.svg/300px-Dominos_pizza_logo.svg.png',
        alternatives: ['dominos', 'domino', 'dominos pizza']
    },
    {
        name: 'Wendy\'s',
        colors: ['#E1000F', '#FFFFFF'],
        category: 'food',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Wendy%27s_full_logo_2012.svg/300px-Wendy%27s_full_logo_2012.svg.png',
        alternatives: ['wendys', 'wendy']
    },
    {
        name: 'Chipotle',
        colors: ['#A81612', '#FFFFFF'],
        category: 'food',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Chipotle_Mexican_Grill_logo.svg/300px-Chipotle_Mexican_Grill_logo.svg.png',
        alternatives: ['chipotle']
    },

    // Retail
    {
        name: 'Target',
        colors: ['#CC0000', '#FFFFFF'],
        category: 'retail',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Target_logo.svg/300px-Target_logo.svg.png',
        alternatives: ['target']
    },
    {
        name: 'Walmart',
        colors: ['#0071CE', '#FFC220'],
        category: 'retail',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Walmart_logo.svg/300px-Walmart_logo.svg.png',
        alternatives: ['walmart']
    },
    {
        name: 'IKEA',
        colors: ['#0051BA', '#FFDB00'],
        category: 'retail',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Ikea_logo.svg/300px-Ikea_logo.svg.png',
        alternatives: ['ikea']
    },
    {
        name: 'Nike',
        colors: ['#000000', '#FFFFFF'],
        category: 'retail',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/300px-Logo_NIKE.svg.png',
        alternatives: ['nike']
    },
    {
        name: 'Adidas',
        colors: ['#000000', '#FFFFFF'],
        category: 'retail',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Adidas_Logo.svg/300px-Adidas_Logo.svg.png',
        alternatives: ['adidas']
    },
    {
        name: 'Costco',
        colors: ['#0063B1', '#E31837'],
        category: 'retail',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Costco_Wholesale_logo_2010-10-26.svg/300px-Costco_Wholesale_logo_2010-10-26.svg.png',
        alternatives: ['costco']
    },
    {
        name: 'H&M',
        colors: ['#DD0000', '#FFFFFF'],
        category: 'retail',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/H%26M-Logo.svg/300px-H%26M-Logo.svg.png',
        alternatives: ['h&m', 'hm', 'h and m']
    },
    {
        name: 'LEGO',
        colors: ['#FFCF00', '#D11013'],
        category: 'retail',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/LEGO_logo.svg/300px-LEGO_logo.svg.png',
        alternatives: ['lego']
    },

    // Automotive
    {
        name: 'Ferrari',
        colors: ['#DC0000', '#FFD700', '#000000'],
        category: 'auto',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Ferrari_logo.svg/300px-Ferrari_logo.svg.png',
        alternatives: ['ferrari']
    },
    {
        name: 'BMW',
        colors: ['#0066B1', '#FFFFFF'],
        category: 'auto',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/BMW.svg/300px-BMW.svg.png',
        alternatives: ['bmw']
    },
    {
        name: 'Mercedes-Benz',
        colors: ['#000000', '#C0C0C0'],
        category: 'auto',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/300px-Mercedes-Logo.svg.png',
        alternatives: ['mercedes', 'mercedes benz', 'mercedes-benz', 'benz']
    },
    {
        name: 'Toyota',
        colors: ['#EB0A1E', '#C0C0C0'],
        category: 'auto',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Toyota_logo.png/300px-Toyota_logo.png',
        alternatives: ['toyota']
    },
    {
        name: 'Ford',
        colors: ['#003478', '#FFFFFF'],
        category: 'auto',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Ford_Motor_Company_Logo.svg/300px-Ford_Motor_Company_Logo.svg.png',
        alternatives: ['ford']
    },
    {
        name: 'Tesla',
        colors: ['#CC0000', '#000000'],
        category: 'auto',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Tesla_logo.png/300px-Tesla_logo.png',
        alternatives: ['tesla']
    },
    {
        name: 'Volkswagen',
        colors: ['#001E50', '#FFFFFF'],
        category: 'auto',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Volkswagen_logo_2019.svg/300px-Volkswagen_logo_2019.svg.png',
        alternatives: ['volkswagen', 'vw']
    },
    {
        name: 'Audi',
        colors: ['#000000', '#C0C0C0'],
        category: 'auto',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Audi_2016.svg/300px-Audi_2016.svg.png',
        alternatives: ['audi']
    },
    {
        name: 'Porsche',
        colors: ['#D5001C', '#FFD700', '#000000'],
        category: 'auto',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Porsche_LogotypeCrest.svg/300px-Porsche_LogotypeCrest.svg.png',
        alternatives: ['porsche']
    },
    {
        name: 'Honda',
        colors: ['#E40521', '#C0C0C0'],
        category: 'auto',
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Honda.svg/300px-Honda.svg.png',
        alternatives: ['honda']
    }
];
