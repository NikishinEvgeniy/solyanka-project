INSERT INTO solyanka.recipes (id, title, description, image_url, author_id, created_at, updated_at)
VALUES (20000, 'Борщ',           'Классический борщ',        NULL, '11111111-1111-1111-1111-111111111111', NOW(), NOW());

INSERT INTO solyanka.products (id, title, image_url)
VALUES (1998, 'P1',   NULL),
       (1999, 'P2',   NULL),
       (1997, 'P3',   NULL)
ON CONFLICT DO NOTHING;
INSERT INTO solyanka.ingredients (id, recipe_id, product_id, amount, unit)
VALUES
    (10000, 20000, 1997, 100, 'кг'),
    (10001, 20000, 1998, 300, 'г'),
    (10002, 20000, 1999, 200, 'мл')
ON CONFLICT DO NOTHING;