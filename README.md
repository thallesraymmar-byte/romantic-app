# Nossa História - Romantic Web App

Uma aplicação web premium, responsiva e mobile-first para casais. Possui um site público com design sofisticado (glassmorphism, animações) e um painel administrativo protegido para o casal gerenciar todo o conteúdo pelo celular.

## 1. Instalação de Dependências

Certifique-se de ter o Node.js instalado. No diretório do projeto, execute:
```bash
npm install
```

## 2. Como Rodar Localmente

Crie um arquivo `.env` na raiz do projeto com as chaves do Supabase (veja o passo 6).
Em seguida, execute:
```bash
npm run dev
```
Acesse `http://localhost:5173`.
O site público fica na rota `/`.
O painel de login na rota `/admin/login`.

## 3. Configuração do Supabase

1. Crie uma conta e um novo projeto no [Supabase](https://supabase.com).
2. Vá até o SQL Editor no painel do Supabase.
3. Cole e execute o código do Passo 4 para criar as tabelas e políticas de segurança.

## 4. Tabelas a Criar (SQL Script)

Execute o seguinte script no SQL Editor do seu projeto Supabase:

```sql
-- Habilita extensão pgcrypto para UUIDs
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Criação das Tabelas
CREATE TABLE couple_profile (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_name TEXT,
  person_one_name TEXT,
  person_two_name TEXT,
  start_date DATE,
  main_phrase TEXT,
  hero_image_url TEXT,
  music_url TEXT,
  love_letter TEXT,
  final_message TEXT,
  constellation_image_url TEXT,
  constellation_phrase TEXT,
  constellation_date_label TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE memories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id UUID REFERENCES couple_profile(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  memory_date DATE,
  image_url TEXT,
  position INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE gallery_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id UUID REFERENCES couple_profile(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption TEXT,
  position INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE love_reasons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  couple_id UUID REFERENCES couple_profile(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  position INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Inserir perfil inicial padrão
INSERT INTO couple_profile (couple_name, start_date, main_phrase)
VALUES ('Nossa História', '2024-01-01', 'Cada detalhe nosso merece ser lembrado.');

-- 3. Configurar Row Level Security (RLS)
ALTER TABLE couple_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE love_reasons ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

-- Políticas Públicas de Leitura
CREATE POLICY "Leitura pública couple_profile" ON couple_profile FOR SELECT USING (true);
CREATE POLICY "Leitura pública memories" ON memories FOR SELECT USING (true);
CREATE POLICY "Leitura pública gallery_photos" ON gallery_photos FOR SELECT USING (true);
CREATE POLICY "Leitura pública love_reasons" ON love_reasons FOR SELECT USING (true);

-- Políticas de Escrita (Apenas Admin)
CREATE POLICY "Admin All couple_profile" ON couple_profile FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin All memories" ON memories FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin All gallery_photos" ON gallery_photos FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));
CREATE POLICY "Admin All love_reasons" ON love_reasons FOR ALL USING (auth.uid() IN (SELECT user_id FROM admin_users));

-- 4. Atualização da Fase 2 (Evolução Premium)
-- Rode isto caso já tenha criado a tabela antes:
ALTER TABLE couple_profile
ADD COLUMN IF NOT EXISTS music_title TEXT,
ADD COLUMN IF NOT EXISTS music_artist TEXT,
ADD COLUMN IF NOT EXISTS music_cover_url TEXT,
ADD COLUMN IF NOT EXISTS theme_variant TEXT DEFAULT 'classic',
ADD COLUMN IF NOT EXISTS primary_color TEXT DEFAULT '#D29197',
ADD COLUMN IF NOT EXISTS secondary_color TEXT DEFAULT '#803445',
ADD COLUMN IF NOT EXISTS background_style TEXT DEFAULT 'gradient',
ADD COLUMN IF NOT EXISTS card_style TEXT DEFAULT 'glass',
ADD COLUMN IF NOT EXISTS gallery_layout TEXT DEFAULT 'stories',
ADD COLUMN IF NOT EXISTS moments_layout TEXT DEFAULT 'stories',
ADD COLUMN IF NOT EXISTS show_floating_hearts BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS show_soft_particles BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS show_romantic_glow BOOLEAN DEFAULT true;

-- 5. Atualização da Fase 3 (Imersão e Temas Avançados)
-- Rode isto caso já tenha criado a tabela antes:
ALTER TABLE couple_profile
ADD COLUMN IF NOT EXISTS intro_enabled BOOLEAN DEFAULT true,
ADD COLUMN IF NOT EXISTS intro_greeting TEXT DEFAULT 'Oii Alynne...',
ADD COLUMN IF NOT EXISTS intro_message TEXT DEFAULT 'Thalles tem algo para mostrar a você...',
ADD COLUMN IF NOT EXISTS intro_button_text TEXT DEFAULT 'Clique aqui para iniciar',
ADD COLUMN IF NOT EXISTS hero_button_text TEXT DEFAULT 'Clique aqui para iniciar',
ADD COLUMN IF NOT EXISTS theme_mode TEXT DEFAULT 'dark',
ADD COLUMN IF NOT EXISTS accent_color TEXT DEFAULT '#F8C8DC',
ADD COLUMN IF NOT EXISTS hero_wallpaper_type TEXT DEFAULT 'gradient',
ADD COLUMN IF NOT EXISTS hero_wallpaper_image_url TEXT,
ADD COLUMN IF NOT EXISTS hero_gradient_preset TEXT DEFAULT 'romantic_dark',
ADD COLUMN IF NOT EXISTS show_floating_music_button BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS music_logo_url TEXT,
ADD COLUMN IF NOT EXISTS music_player_style TEXT DEFAULT 'premium_streaming',
ADD COLUMN IF NOT EXISTS constellation_image_fit TEXT DEFAULT 'cover',
ADD COLUMN IF NOT EXISTS constellation_image_position_x INTEGER DEFAULT 50,
ADD COLUMN IF NOT EXISTS constellation_image_position_y INTEGER DEFAULT 50,
ADD COLUMN IF NOT EXISTS constellation_image_zoom NUMERIC DEFAULT 1,
ADD COLUMN IF NOT EXISTS constellation_layout TEXT DEFAULT 'cosmic_card',
ADD COLUMN IF NOT EXISTS reasons_card_style TEXT DEFAULT 'romantic_letters';

-- 6. Atualização da Fase 4 (Customização Visual Avançada)
-- Rode isto caso já tenha criado a tabela antes:
ALTER TABLE couple_profile
ADD COLUMN IF NOT EXISTS theme_preset TEXT DEFAULT 'romantic_dark',
ADD COLUMN IF NOT EXISTS heading_font TEXT DEFAULT 'Playfair Display',
ADD COLUMN IF NOT EXISTS body_font TEXT DEFAULT 'Inter',
ADD COLUMN IF NOT EXISTS text_heading_color TEXT,
ADD COLUMN IF NOT EXISTS text_main_color TEXT,
ADD COLUMN IF NOT EXISTS text_muted_color TEXT,
ADD COLUMN IF NOT EXISTS button_bg_color TEXT,
ADD COLUMN IF NOT EXISTS button_text_color TEXT,
ADD COLUMN IF NOT EXISTS card_bg_color TEXT,
ADD COLUMN IF NOT EXISTS border_color TEXT,
ADD COLUMN IF NOT EXISTS card_radius TEXT DEFAULT 'rounded-2xl',
ADD COLUMN IF NOT EXISTS card_shadow TEXT DEFAULT 'shadow-lg',
ADD COLUMN IF NOT EXISTS button_style TEXT DEFAULT 'pill',
ADD COLUMN IF NOT EXISTS layout_spacing TEXT DEFAULT 'normal',
ADD COLUMN IF NOT EXISTS background_image_url TEXT,
ADD COLUMN IF NOT EXISTS background_overlay_opacity NUMERIC DEFAULT 0.4,
ADD COLUMN IF NOT EXISTS timeline_immersive_enabled BOOLEAN DEFAULT true,
ADD COLUMN IF NOT EXISTS timeline_immersive_style TEXT DEFAULT 'stories';
```

*(Lembre-se de ir até `Authentication -> Users` no Supabase, criar um novo usuário com email/senha e depois copiar o UID desse usuário para inserir na tabela `admin_users` manualmente).*

## 5. Buckets de Storage a Criar

Vá na aba "Storage" do Supabase e crie os seguintes buckets (como **Public**):
- `romantic-images`
- `romantic-audio`
- `constellation-images`

Nas políticas do Storage, adicione uma regra permitindo `SELECT` para todos, e `INSERT/UPDATE/DELETE` apenas para usuários autenticados.

## 6. Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto contendo as seguintes chaves (obtidas em *Project Settings -> API* no Supabase):

```env
VITE_SUPABASE_URL=sua-url-do-projeto
VITE_SUPABASE_ANON_KEY=sua-chave-anon-publica
```
*Atenção: Não use a service_role key.* O app usa a anon key juntamente com autenticação padrão e RLS para garantir a segurança. Se as chaves não estiverem no `.env`, o site carregará **dados temporários visuais (mocks)** para que você veja a interface funcionando.

## 7. Deploy no Netlify

O projeto já contém o arquivo `netlify.toml` preparado para Single Page Applications (SPA).

1. Faça o commit do seu código para o GitHub/GitLab.
2. Acesse sua conta no Netlify.
3. Clique em "Add new site" -> "Import an existing project".
4. Selecione seu repositório.
5. Em "Build settings", o comando será `npm run build` e o diretório será `dist`.
6. Adicione em "Environment variables" as mesmas chaves do `.env` (`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`).
7. Clique em "Deploy site".
# romantic-app
