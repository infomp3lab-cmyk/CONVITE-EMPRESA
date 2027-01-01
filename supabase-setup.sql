create table eventos(id uuid primary key default gen_random_uuid(), titulo text not null, categoria text, layout_id int, config_json jsonb not null,
 lotacao_total int not null check(lotacao_total>0), lugares_ocupados int not null default 0, max_acompanhantes int not null default 0 check(max_acompanhantes between 0 and 20),
 pin_portaria text not null check(pin_portaria ~ '^[0-9]{4,6}$'), admin_key uuid not null default gen_random_uuid(),
 pin_falhas int not null default 0, bloqueado_ate timestamptz, ativo boolean not null default true, criado_em timestamptz not null default now());
create table confirmacoes(id uuid primary key default gen_random_uuid(), evento_id uuid not null references eventos on delete cascade,
 codigo_convite text not null, nome_convidado text not null, telefone text, acompanhantes int not null default 0, total_pessoas int not null,
 restricoes_notas text, status_checkin boolean not null default false, hora_checkin timestamptz, criado_em timestamptz not null default now(),
 unique(evento_id,codigo_convite));
-- RLS sem políticas: ninguém lê nem escreve diretamente; tudo passa pelas funções abaixo
alter table eventos enable row level security;
alter table confirmacoes enable row level security;

create function obter_evento(p_id uuid) returns jsonb language sql security definer set search_path=public as $$
 select jsonb_build_object('config',config_json,'lotacao',lotacao_total,'ocupados',lugares_ocupados,'maxa',max_acompanhantes,'ativo',ativo) from eventos where id=p_id $$;

create function guardar_evento(p_id uuid,p_key uuid,p_config jsonb,p_lotacao int,p_maxa int,p_pin text,p_ativo boolean) returns jsonb language plpgsql security definer set search_path=public as $$
declare e eventos;
begin
 if p_id is null then
  insert into eventos(titulo,categoria,layout_id,config_json,lotacao_total,max_acompanhantes,pin_portaria)
  values(p_config->>'titulo',p_config->>'category',(p_config->>'layoutId')::int,p_config,p_lotacao,p_maxa,p_pin) returning * into e;
 else
  select * into e from eventos where id=p_id and admin_key=p_key for update;
  if not found then raise exception 'SEM_PERMISSAO'; end if;
  if p_lotacao<e.lugares_ocupados then raise exception 'LOTACAO_INFERIOR_AOS_CONFIRMADOS'; end if;
  update eventos set titulo=p_config->>'titulo',categoria=p_config->>'category',layout_id=(p_config->>'layoutId')::int,config_json=p_config,
   lotacao_total=p_lotacao,max_acompanhantes=p_maxa,pin_portaria=coalesce(nullif(p_pin,''),pin_portaria),ativo=p_ativo where id=p_id returning * into e;
 end if;
 return jsonb_build_object('id',e.id,'key',e.admin_key);
end $$;

create function confirmar_presenca_segura(p_evento uuid,p_nome text,p_tel text,p_acomp int,p_notas text) returns jsonb language plpgsql security definer set search_path=public as $$
declare e eventos; c confirmacoes; n int:=1+p_acomp; cod text;
begin
 select * into e from eventos where id=p_evento for update; -- bloqueia o evento: duas pessoas não ocupam a mesma vaga
 if not found or not e.ativo then raise exception 'EVENTO_ENCERRADO'; end if;
 if p_acomp is null or p_acomp<0 or p_acomp>e.max_acompanhantes then raise exception 'ACOMPANHANTES_INVALIDOS'; end if;
 if coalesce(trim(p_nome),'')='' then raise exception 'NOME_OBRIGATORIO'; end if;
 if e.lugares_ocupados+n>e.lotacao_total then raise exception 'LOTACAO_ESGOTADA'; end if;
 loop cod:='EVT-'||upper(substr(md5(gen_random_uuid()::text),1,6));
  exit when not exists(select 1 from confirmacoes where evento_id=p_evento and codigo_convite=cod); end loop;
 insert into confirmacoes(evento_id,codigo_convite,nome_convidado,telefone,acompanhantes,total_pessoas,restricoes_notas)
 values(p_evento,cod,left(trim(p_nome),120),left(p_tel,30),p_acomp,n,left(p_notas,500)) returning * into c;
 update eventos set lugares_ocupados=lugares_ocupados+n where id=p_evento;
 return to_jsonb(c);
end $$;

create function lista_admin(p_id uuid,p_key uuid) returns jsonb language plpgsql security definer set search_path=public as $$
declare e eventos;
begin
 select * into e from eventos where id=p_id and admin_key=p_key;
 if not found then raise exception 'SEM_PERMISSAO'; end if;
 return jsonb_build_object('lotacao',e.lotacao_total,'ocupados',e.lugares_ocupados,'maxa',e.max_acompanhantes,'ativo',e.ativo,'config',e.config_json,
  'lista',(select coalesce(jsonb_agg(to_jsonb(c) order by criado_em),'[]') from confirmacoes c where evento_id=p_id));
end $$;

-- Portaria: devolve {erro} em vez de exceção para a contagem de PIN errado ficar gravada
create function portaria(p_id uuid,p_pin text,p_codigo text default null) returns jsonb language plpgsql security definer set search_path=public as $$
declare e eventos; c confirmacoes; r text;
begin
 select * into e from eventos where id=p_id for update;
 if not found then return '{"erro":"Evento não encontrado"}'; end if;
 if e.bloqueado_ate>now() then return '{"erro":"Demasiadas tentativas. Aguarde 5 minutos."}'; end if;
 if e.pin_portaria is distinct from p_pin then
  update eventos set pin_falhas=(pin_falhas+1)%10, bloqueado_ate=case when pin_falhas>=9 then now()+interval '5 minutes' end where id=p_id;
  return '{"erro":"PIN incorreto"}'; end if;
 update eventos set pin_falhas=0 where id=p_id;
 if p_codigo is not null then
  update confirmacoes set status_checkin=true,hora_checkin=now() where evento_id=p_id and codigo_convite=upper(trim(p_codigo)) and not status_checkin returning * into c;
  if found then r:='ok'; else
   select * into c from confirmacoes where evento_id=p_id and codigo_convite=upper(trim(p_codigo));
   r:=case when found then 'usado' else 'invalido' end; end if;
 end if;
 return jsonb_build_object('titulo',e.titulo,'resultado',r,'convite',case when c.id is not null then to_jsonb(c) end,
  'lista',(select coalesce(jsonb_agg(to_jsonb(x) order by nome_convidado),'[]') from confirmacoes x where evento_id=p_id));
end $$;
