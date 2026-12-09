CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, price, description)
SELECT 'Laptop', 25000, 'Powerful laptop for work'
WHERE NOT EXISTS (
    SELECT 1 FROM products WHERE name = 'Laptop'
);

INSERT INTO products (name, price, description)
SELECT 'Smartphone', 15000, 'Modern smartphone'
WHERE NOT EXISTS (
    SELECT 1 FROM products WHERE name = 'Smartphone'
);

INSERT INTO products (name, price, description)
SELECT 'Headphones', 2500, 'Wireless headphones'
WHERE NOT EXISTS (
    SELECT 1 FROM products WHERE name = 'Headphones'
);
