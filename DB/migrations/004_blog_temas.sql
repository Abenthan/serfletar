ALTER TABLE posts
  ADD COLUMN IF NOT EXISTS service_slug TEXT NOT NULL DEFAULT '';

CREATE INDEX IF NOT EXISTS posts_service_slug_idx ON posts (service_slug);

UPDATE posts SET service_slug = 'transporte-carga-masiva'
 WHERE slug = 'como-elegir-transporte-carga-masiva' AND service_slug = '';
UPDATE posts SET service_slug = 'distribucion-corporativa'
 WHERE slug = 'distribucion-corporativa-valle-de-aburra' AND service_slug = '';
UPDATE posts SET service_slug = 'desembalaje-contenedores-itr'
 WHERE slug IN ('desembalaje-contenedores-itr', 'retiro-descontenerizacion-contenedores-itr-como-coordinarlo')
   AND service_slug = '';
UPDATE posts SET service_slug = 'servicios-integrales-carga'
 WHERE slug = 'carga-extradimensionada-que-evaluar-antes-transporte-especial' AND service_slug = '';
UPDATE posts SET service_slug = 'vehiculo-con-conductor'
 WHERE slug = 'flota-propia-y-fidelizada' AND service_slug = '';

UPDATE posts
   SET tags = array_replace(
                array_replace(
                  array_replace(
                    array_replace(
                      array_replace(tags, 'logistica', 'logística'),
                      'logistica industrial', 'logística industrial'),
                    'distribucion', 'distribución'),
                  'importacion', 'importación'),
                'Valle de Aburra', 'Valle de Aburrá')
 WHERE tags && ARRAY['logistica', 'logistica industrial', 'distribucion', 'importacion', 'Valle de Aburra'];
