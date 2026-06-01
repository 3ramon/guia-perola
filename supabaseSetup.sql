create extension if not exists "pgcrypto";

create table categorias (
  id uuid primary key default gen_random_uuid(),
  nome text unique not null,
  created_at timestamptz default now()
);

create table estabelecimentos (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  categoria text not null references categorias(nome),
  subcategoria text not null,
  descricao_curta text,
  descricao text,
  avaliacao numeric(2,1) not null default 0 check (avaliacao >= 0 and avaliacao <= 5),
  qtd_avaliacao integer default 0,
  contato jsonb not null default '{}' ::jsonb,
  endereco jsonb not null default '{}' ::jsonb,
  imagem_url text,
  horario_funcionamento jsonb default '{}'::jsonb,
  aberto_manual boolean default null,
  ativo boolean default true,
  verificado boolean default false,
  destaque boolean default false,
  criado_por uuid references auth.users(id),
  aprovado_por uuid references auth.users(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text,
  role text not null default 'user'
    check (role in ('admin', 'user')),
  created_at timestamptz default now()
);

insert into profiles (id, nome, role)
values (
  'COLE_AQUI_O_ID_DO_SEU_USUARIO',
  'Ramon',
  'admin'
);


CREATE INDEX idx_estabelecimentos_categoria ON estabelecimentos(categoria);

insert into categorias (nome) values
('Gastronomia'),
('Saude'),
('Cultura');

insert into estabelecimentos (
  nome ,
  categoria,
  subcategoria ,
  descricao_curta ,
  descricao ,
  avaliacao,
  qtd_avaliacao
  contato ,
  endereco ,
  horario_funcionamento,
  aberto_manual,
  ativo,
  verificado,
  destaque
) values (
  'Marrom Café',
  'Gastronomia',
  'Cafeteria',
  'Cafeteria mais famosa da cidade!',
  '',
  4.8,
  29,
  '{"telefone": "(11) 98765-4321", "email": "contato@marromcafe.com.br", "instagram": "@marromcafeperola"}',
  '{"rua": "Alameda dos Bits, 1024", "bairro": "Vila Mariana", "referencia": "Centro"}',
  '{"Domingo":"08:00 as 18:00", "Segunda":"08:00 as 18:00", "Terca":"08:00 as 18:00", "Quarta":"08:00 as 18:00", 
  "Quinta":"08:00 as 18:00", "Sexta":"08:00 as 18:00", "Sabado":"08:00 as 18:00"}',
  true,
  true,
  false,
  true
);

-- criando funcao para verificar admin
create or replace function is_admin()
returns boolean
language sql
security definer
as $$
  select exists (
    select 1
    from profiles
    where id = auth.uid()
    and role = 'admin'
  );
$$;

-- polices de admin para fazer insert, update e delete  
create policy "Admin pode inserir estabelecimentos"
on estabelecimentos
for insert
to authenticated
with check (is_admin());

create policy "Admin pode atualizar estabelecimentos"
on estabelecimentos
for update
to authenticated
using (is_admin())
with check (is_admin());

create policy "Admin pode deletar estabelecimentos"
on estabelecimentos
for delete
to authenticated
using (is_admin());

-- Habilitar RLS nas tabelas
ALTER TABLE categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE estabelecimentos ENABLE ROW LEVEL SECURITY;

-- Leitura publica (qualquer um pode ver)
CREATE POLICY "Leitura publica categorias" ON categorias
    FOR SELECT USING (true);

CREATE POLICY "Leitura publica estabelecimentos"
  ON estabelecimentos FOR SELECT USING (ativo = true);
   