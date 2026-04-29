USE smart_canteen;

-- Insert admin user (password: admin123)
INSERT INTO users (name, email, password, role) VALUES
('Canteen Admin', 'admin@canteen.edu', '$2a$12$LJ3m4ys3uz0Gx1KeJRHbn.Q8WDOmYxH7VHljGJMNfSsN5M5r2XEUK', 'admin');

-- Insert demo user (password: user123)
INSERT INTO users (name, email, password, role) VALUES
('Alex Thompson', 'alex.thompson@university.edu', '$2a$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user');

-- Insert menu items - Snacks
INSERT INTO menu_items (name, description, price, category, image_url, availability) VALUES
('Warm Choco Cookies', 'Freshly baked triple chocolate chip cookies, served warm in a set of three.', 4.50, 'snacks', 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop', TRUE),
('Power Mix Bowl', 'A high-protein blend of roasted almonds, walnuts, seeds and dried forest berries.', 6.75, 'snacks', 'https://images.unsplash.com/photo-1511690743698-d9d18f7e20f1?w=400&h=300&fit=crop', TRUE),
('Banana Nut Bread', 'Moist banana loaf topped with crunchy toasted walnuts. Perfect for a study break.', 3.95, 'snacks', 'https://images.unsplash.com/photo-1585023245587-60a79427e431?w=400&h=300&fit=crop', TRUE),
('Artisan Latte', 'Double shot of premium espresso with silky steamed milk and subtle latte art.', 4.25, 'snacks', 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=300&fit=crop', TRUE),
('Green Vitality Juice', 'Cold-pressed celery, cucumber, kale, apple, and a hint of lemon.', 5.50, 'snacks', 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop', TRUE),
('Classic Nachos', 'Crispy tortilla chips with melted cheese, jalapeños, salsa and sour cream.', 5.25, 'snacks', 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&h=300&fit=crop', TRUE);

-- Insert menu items - Breakfast
INSERT INTO menu_items (name, description, price, category, image_url, availability) VALUES
('Avocado Toast', 'Sourdough bread topped with smashed avocado, cherry tomatoes, and microgreens.', 7.50, 'breakfast', 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=400&h=300&fit=crop', TRUE),
('Double Espresso', 'Rich and bold double shot espresso from premium Arabica beans.', 3.25, 'breakfast', 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=300&fit=crop', TRUE),
('Almond Croissant', 'Buttery, flaky croissant filled with almond cream and topped with sliced almonds.', 4.75, 'breakfast', 'https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&h=300&fit=crop', TRUE),
('Berry Smoothie Bowl', 'Thick smoothie base of mixed berries topped with granola, coconut, and chia seeds.', 8.50, 'breakfast', 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop', TRUE),
('Egg Benedict', 'Poached eggs on English muffin with hollandaise sauce and smoked ham.', 9.25, 'breakfast', 'https://images.unsplash.com/photo-1608039829572-9b0189d03739?w=400&h=300&fit=crop', TRUE),
('Pancake Stack', 'Fluffy buttermilk pancakes with maple syrup, fresh berries, and whipped cream.', 7.95, 'breakfast', 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop', TRUE);

-- Insert menu items - Lunch
INSERT INTO menu_items (name, description, price, category, image_url, availability) VALUES
('Greek Garden Salad', 'Crisp romaine lettuce with feta cheese, kalamata olives, and house-made vinaigrette.', 8.50, 'lunch', 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop', TRUE),
('Classic Teriyaki Bowl', 'Grilled chicken with teriyaki glaze, steamed rice, edamame, and pickled ginger.', 11.50, 'lunch', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop', TRUE),
('Mediterranean Quinoa Bowl', 'Warm quinoa with roasted vegetables, hummus, feta cheese, and tahini dressing.', 10.25, 'lunch', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop', TRUE),
('Grilled Chicken Sandwich', 'Herb-marinated chicken breast with avocado, bacon, and chipotle mayo on ciabatta.', 9.75, 'lunch', 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400&h=300&fit=crop', TRUE),
('Miso Ramen', 'Rich miso broth with ramen noodles, soft-boiled egg, chashu pork, and nori.', 12.50, 'lunch', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop', TRUE),
('Wild Berry Blast', 'Refreshing blend of strawberries, blueberries, raspberries with sparkling water.', 4.50, 'lunch', 'https://images.unsplash.com/photo-1497534446932-c925d1a93e5b?w=400&h=300&fit=crop', TRUE);
