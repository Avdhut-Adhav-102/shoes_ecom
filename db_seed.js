var exe = require('./connection');

async function seed() {
    try {
        console.log('Starting database seeding...');

        // 1. Seed slider images
        console.log('Seeding sliders...');
        await exe(`DELETE FROM slider`);
        const sliders = [
            {
                title: 'New Season Air Jordan',
                image: '1754893764606slider.avif',
                description: 'Experience premium comfort and performance with our new sneaker arrivals.',
                btn_text: 'Shop Men',
                btn_link: '/product_list?cat=men'
            },
            {
                title: 'Casual and Sports Style',
                image: '1754894518890slie.jpeg',
                description: 'Find your perfect fit with our wide variety of stylish and sports footwear.',
                btn_text: 'Shop All',
                btn_link: '/product_list'
            },
            {
                title: 'Kids Fashion Collection',
                image: '1755010645454boy1.jpeg',
                description: 'Sturdy, durable and colorful shoes designed specifically for kids.',
                btn_text: 'Shop Kids Boys',
                btn_link: '/product_list?cat=KidBoys'
            }
        ];
        for (const slide of sliders) {
            await exe(
                `INSERT INTO slider (slider_title, slider_image, slider_description, slider_button_text, slider_button_link) VALUES (?, ?, ?, ?, ?)`,
                [slide.title, slide.image, slide.description, slide.btn_text, slide.btn_link]
            );
        }

        // 2. Seed Brands (we use INSERT IGNORE to preserve existing brands if table has auto-increment ID matches)
        console.log('Seeding brands...');
        const brands = [
            { id: 1, name: 'nike' },
            { id: 2, name: 'adidas' },
            { id: 3, name: 'puma' }
        ];
        for (const brand of brands) {
            await exe(
                `INSERT INTO product_brands (product_brand_id, product_brand_name) VALUES (?, ?) ON DUPLICATE KEY UPDATE product_brand_name = ?`,
                [brand.id, brand.name, brand.name]
            );
        }

        // 3. Seed Styles
        console.log('Seeding styles...');
        await exe(`DELETE FROM product_styles`);
        const styles = [
            { id: 1, name: 'formal', image: '1782713713950bottle image.jpg' },
            { id: 2, name: 'Sports', image: '1753860790731sports.jpeg' },
            { id: 3, name: 'Sneakers', image: '1754919263310Screenshot 2025-01-11 113020.png' }
        ];
        for (const style of styles) {
            await exe(
                `INSERT INTO product_styles (product_style_id, product_style_name, product_style_image) VALUES (?, ?, ?)`,
                [style.id, style.name, style.image]
            );
        }

        // 4. Seed Types
        console.log('Seeding types...');
        await exe(`DELETE FROM product_types`);
        const types = [
            { id: 1, name: 'Running', image: '1753861345175running.jpeg' },
            { id: 2, name: 'Casual', image: '1754664517575Screenshot 2025-01-17 134233.png' }
        ];
        for (const type of types) {
            await exe(
                `INSERT INTO product_types (product_type_id, product_type_name, product_type_image) VALUES (?, ?, ?)`,
                [type.id, type.name, type.image]
            );
        }

        // 5. Seed Products
        console.log('Seeding products...');
        await exe(`DELETE FROM products`);
        const products = [
            {
                name: 'Nike Air Jordan High',
                market_price: '15000',
                price: '12000',
                brand_id: 1,
                style_id: 2,
                type_id: 1,
                is_trending: 'yes',
                product_for: 'male',
                kid_type: '',
                stock: 10,
                color: 'Red/Black',
                image: '1754657903366air jrodan.jpeg',
                description: 'Classic high top Air Jordan basketball sneakers providing dynamic comfort, premium leather, and legendary style.'
            },
            {
                name: 'Skechers D-Lites Cozy',
                market_price: '6000',
                price: '4500',
                brand_id: 1,
                style_id: 3,
                type_id: 2,
                is_trending: 'yes',
                product_for: 'female',
                kid_type: '',
                stock: 15,
                color: 'White',
                image: '1755238674181skechers.jpg',
                description: 'Highly cushioned Skechers casual sneakers. Extremely lightweight design with air-cooled memory foam insole.'
            },
            {
                name: 'Nike C1ty Premium',
                market_price: '7500',
                price: '5200',
                brand_id: 1,
                style_id: 2,
                type_id: 1,
                is_trending: 'yes',
                product_for: 'male',
                kid_type: '',
                stock: 8,
                color: 'Black/Orange',
                image: '1755010200002NIKE+C1TY.avif',
                description: 'Durable and breathable training shoes built for high active sports performance, cross-training and track running.'
            },
            {
                name: 'Adidas Kids Playstar',
                market_price: '4000',
                price: '2800',
                brand_id: 2,
                style_id: 2,
                type_id: 2,
                is_trending: 'no',
                product_for: 'Kids',
                kid_type: 'Boys',
                stock: 20,
                color: 'Blue/Yellow',
                image: '1754716729717Screenshot 2025-01-17 134345.png',
                description: 'Flexible and robust running/casual trainers for young kids. Easy strap closures and supportive sole.'
            }
        ];

        for (const prod of products) {
            await exe(
                `INSERT INTO products (
                    product_name, product_market_price, product_price, product_brand_id, product_style_id, product_type_id, product_is_trending, product_for, product_kid_type, product_stock, product_color, product_main_image, product_description
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    prod.name, prod.market_price, prod.price, prod.brand_id, prod.style_id, prod.type_id, prod.is_trending, prod.product_for, prod.kid_type, prod.stock, prod.color, prod.image, prod.description
                ]
            );
        }

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (err) {
        console.error('Error seeding database:', err.message);
        process.exit(1);
    }
}

seed();
