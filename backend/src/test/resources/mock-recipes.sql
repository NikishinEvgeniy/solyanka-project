INSERT INTO solyanka.recipes (title, description, image_url, author_id, created_at, updated_at) VALUES
                                                                                                    ('Борщ',            'Классический украинский борщ со свёклой и говядиной',      'https://img.example.com/borscht.jpg',   '11111111-1111-1111-1111-111111111111', NOW(), NOW()),
                                                                                                    ('Щи',              'Наваристые щи из свежей капусты',                          'https://img.example.com/schi.jpg',      '22222222-2222-2222-2222-222222222222', NOW(), NOW()),
                                                                                                    ('Оливье',          'Новогодний салат с колбасой и майонезом',                  'https://img.example.com/olivier.jpg',   '33333333-3333-3333-3333-333333333333', NOW(), NOW()),
                                                                                                    ('Пельмени',        'Домашние пельмени с мясным фаршем',                        'https://img.example.com/pelmeni.jpg',   '44444444-4444-4444-4444-444444444444', NOW(), NOW()),
                                                                                                    ('Блины',           'Тонкие блины на молоке',                                   'https://img.example.com/bliny.jpg',     '55555555-5555-5555-5555-555555555555', NOW(), NOW()),
                                                                                                    ('Сырники',         'Сырники из творога со сгущёнкой',                          'https://img.example.com/syrniki.jpg',   '66666666-6666-6666-6666-666666666666', NOW(), NOW()),
                                                                                                    ('Гречка с мясом',  'Гречневая каша с тушёной говядиной',                       'https://img.example.com/grechka.jpg',   '77777777-7777-7777-7777-777777777777', NOW(), NOW()),
                                                                                                    ('Куриный суп',     'Лёгкий суп с курицей и лапшой',                            'https://img.example.com/chicken.jpg',   '88888888-8888-8888-8888-888888888888', NOW(), NOW()),
                                                                                                    ('Плов',            'Узбекский плов с бараниной и зирой',                       NULL,                                    '99999999-9999-9999-9999-999999999999', NOW(), NOW()),
                                                                                                    ('Винегрет',        'Овощной салат со свёклой и квашеной капустой',             'https://img.example.com/vinegret.jpg',   'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', NOW(), NOW());
INSERT INTO solyanka.products (title, image_url)
VALUES ('P1',   NULL),
       ('P2', NULL),
       ('P3',   NULL);

INSERT INTO solyanka.ingredients (recipe_id, product_id, amount, unit)
VALUES
    ((SELECT id FROM solyanka.recipes  WHERE title = 'Борщ'   LIMIT 1),
     (SELECT id FROM solyanka.products WHERE title = 'P1' LIMIT 1), 200.0, 'г'),
    ((SELECT id FROM solyanka.recipes  WHERE title = 'Борщ'   LIMIT 1),
     (SELECT id FROM solyanka.products WHERE title = 'P2' LIMIT 1), 300.0, 'г'),
    ((SELECT id FROM solyanka.recipes  WHERE title = 'Борщ'   LIMIT 1),
     (SELECT id FROM solyanka.products WHERE title = 'P3' LIMIT 1), 100.0, 'г');