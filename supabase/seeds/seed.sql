-- Insert Cities
INSERT INTO public.cities (id, name, state, slug) VALUES
('11111111-1111-1111-1111-111111111111', 'Cuiabá', 'MT', 'cuiaba'),
('22222222-2222-2222-2222-222222222222', 'Campo Grande', 'MS', 'campo-grande'),
('33333333-3333-3333-3333-333333333333', 'Goiânia', 'GO', 'goiania'),
('44444444-4444-4444-4444-444444444444', 'Brasília', 'DF', 'brasilia')
ON CONFLICT (id) DO NOTHING;

-- Insert Neighborhoods
INSERT INTO public.neighborhoods (id, city_id, name, slug) VALUES
('11111111-1111-1111-2222-111111111111', '11111111-1111-1111-1111-111111111111', 'Centro-Sul', 'centro-sul'),
('11111111-1111-1111-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'Goiabeiras', 'goiabeiras'),
('22222222-2222-2222-2222-111111111111', '22222222-2222-2222-2222-222222222222', 'Tiradentes', 'tiradentes'),
('33333333-3333-3333-2222-111111111111', '33333333-3333-3333-3333-333333333333', 'Setor Bueno', 'setor-bueno'),
('44444444-4444-4444-2222-111111111111', '44444444-4444-4444-4444-444444444444', 'Asa Sul', 'asa-sul')
ON CONFLICT (id) DO NOTHING;

-- Insert Features
INSERT INTO public.property_features (id, name, icon) VALUES
('11111111-3333-3333-3333-111111111111', 'Piscina', 'droplet'),
('22222222-3333-3333-3333-222222222222', 'Churrasqueira', 'flame'),
('33333333-3333-3333-3333-333333333333', 'Academia', 'dumbbell'),
('44444444-3333-3333-3333-444444444444', 'Varanda Gourmet', 'utensils'),
('55555555-3333-3333-3333-555555555555', 'Mobiliado', 'sofa')
ON CONFLICT (id) DO NOTHING;

-- Insert Properties
INSERT INTO public.properties (id, code, property_type, purpose, status, title, description, sale_price, rent_price, area, bedrooms, bathrooms, suites, parking_spots, city_id, neighborhood_id, is_featured) VALUES
('11111111-4444-4444-4444-111111111111', 'REF001', 'apartment', 'sale', 'active', 'Apartamento de Luxo no Goiabeiras', 'Lindo apartamento com vista panorâmica.', 1200000.00, NULL, 150.0, 3, 4, 3, 2, '11111111-1111-1111-1111-111111111111', '11111111-1111-1111-2222-222222222222', true),
('22222222-4444-4444-4444-222222222222', 'REF002', 'house', 'rent', 'active', 'Casa Espaçosa em Tiradentes', 'Casa com quintal grande e área de lazer.', NULL, 4500.00, 250.0, 4, 3, 2, 4, '22222222-2222-2222-2222-222222222222', '22222222-2222-2222-2222-111111111111', false),
('33333333-4444-4444-4444-333333333333', 'REF003', 'apartment', 'both', 'active', 'Flat Mobiliado no Setor Bueno', 'Excelente localização, ideal para executivos.', 350000.00, 2500.00, 45.0, 1, 1, 1, 1, '33333333-3333-3333-3333-333333333333', '33333333-3333-3333-2222-111111111111', true)
ON CONFLICT (id) DO NOTHING;

-- Insert Property Images
INSERT INTO public.property_images (property_id, url, is_cover, sort_order) VALUES
('11111111-4444-4444-4444-111111111111', 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop', true, 1),
('22222222-4444-4444-4444-222222222222', 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop', true, 1),
('33333333-4444-4444-4444-333333333333', 'https://images.unsplash.com/photo-1502672260266-1c1de2d93688?q=80&w=1980&auto=format&fit=crop', true, 1);

-- Insert Property Feature Relations
INSERT INTO public.property_feature_rel (property_id, feature_id) VALUES
('11111111-4444-4444-4444-111111111111', '11111111-3333-3333-3333-111111111111'),
('11111111-4444-4444-4444-111111111111', '22222222-3333-3333-3333-222222222222'),
('22222222-4444-4444-4444-222222222222', '11111111-3333-3333-3333-111111111111'),
('33333333-4444-4444-4444-333333333333', '33333333-3333-3333-3333-333333333333'),
('33333333-4444-4444-4444-333333333333', '55555555-3333-3333-3333-555555555555')
ON CONFLICT DO NOTHING;
