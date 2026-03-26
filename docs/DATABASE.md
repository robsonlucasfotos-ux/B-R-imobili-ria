# Database Architecture — B&R Brito Junior Imobiliária

## Table Overview

### `cities`
- **id**: UUID
- **name**: Text
- **state**: Text (UF)
- **slug**: Text (Unique)

### `neighborhoods`
- **id**: UUID
- **city_id**: UUID (Foreign Key to cities)
- **name**: Text
- **slug**: Text (Unique)

### `properties`
- Core table for all real estate listings.
- **code**: Unique alphanumeric code (e.g., REF001)
- **property_type**: 'apartment', 'house', 'commercial', 'land'
- **purpose**: 'sale', 'rent', 'both'
- **status**: 'active', 'inactive', 'sold', 'rented'
- Prices: sale, rent, condominium, iptu
- Relations: city_id, neighborhood_id

### `property_images`
- Stores image URLs (bucket paths)
- **property_id**: Foreign Key on properties
- **url**: Full URL or storage path
- **is_cover**: Boolean
- **sort_order**: Integer

### `property_features`
- Dictionary of amenities (Piscina, Academia, etc.)
- **icon**: Relates to a `lucide-react` icon name

### `property_feature_rel`
- Many-to-many junction table between properties and property_features.

### `leads`
- CRM system table capturing all contact requests.
- **property_id**: Nullable (if lead came from a specific property page)
- **source**: 'website', 'property_page', 'contact_page', 'owner_capture'
- **status**: Pipeline status ('new', 'contacted', 'qualified', 'closed', 'lost')

### `blog_posts`
- SEO content table
- **slug**: Unique URL slug
- **published_at**: If null, it's a draft

## Security (Row Level Security - RLS)
- Read access is granted to public for `cities`, `neighborhoods`, `property_features`, `property_feature_rel`.
- Read access to `properties` and `property_images` where `status = 'active'`.
- Insert access is granted to everyone for `leads`.
- Admin write/update/delete requires authenticated user with appropriate permissions (handled securely via standard Supabase setup).
