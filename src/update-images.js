const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

async function updateImages() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME
        });

        console.log('Connected to database.');

        const updates = [
            { name: 'Premium Wireless Headphones', image: 'images/headphones.png' },
            { name: 'Smart Fitness Watch', image: 'images/smartwatch.png' },
            { name: 'Ergonomic Office Chair', image: 'images/chair.png' },
            { name: 'Mechanical Keyboard', image: 'images/keyboard.png' },
            { name: '4K Ultra HD Monitor', image: 'images/monitor.png' }
        ];

        for (const item of updates) {
            const [result] = await connection.query(
                'UPDATE products SET image = ? WHERE name LIKE ?',
                [item.image, `%${item.name}%`]
            );
            console.log(`Updated ${item.name}: ${result.affectedRows} row(s) affected.`);
        }

        await connection.end();
        console.log('All images updated successfully.');
        process.exit(0);

    } catch (error) {
        console.error('Error updating images:', error);
        process.exit(1);
    }
}

updateImages();
