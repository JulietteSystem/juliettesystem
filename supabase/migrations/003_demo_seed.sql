-- JulietteSystem demo seed
-- Run after creating your first user:
--   select public.seed_demo_data('<your-auth-user-uuid>');
--
-- Or from SQL Editor after signup:
--   select public.seed_demo_data(auth.uid());

create or replace function public.seed_demo_data(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_elena uuid;
  v_bianchi uuid;
  v_neri uuid;
  v_verde uuid;
  v_guidi uuid;
  v_conti uuid;
  v_villa uuid;
  v_livia uuid;
  v_n12 uuid;
  v_showroom uuid;
  v_olmo uuid;
  v_lotto_b uuid;
  v_lotto_c uuid;
  v_loft uuid;
  v_duna uuid;
  v_est1 uuid;
  v_est2 uuid;
begin
  if p_user_id is null then
    raise exception 'user_id is required';
  end if;

  -- Skip if user already has clients
  if exists (select 1 from public.clients where user_id = p_user_id limit 1) then
    raise notice 'Demo data already exists for this user — skipping.';
    return;
  end if;

  update public.profiles
  set full_name = coalesce(full_name, 'Giulia Nicolini'),
      role = 'admin'
  where id = p_user_id;

  -- Clients
  insert into public.clients (user_id, slug, name, subtitle, city, phone, email, notes, client_since, active_project, last_contact_at)
  values
    (p_user_id, 'elena-rossi', 'Elena Rossi', 'Cliente privato · Ristrutturazione residenziale', 'Firenze', '+39 333 421 7830', 'elena.rossi@example.it',
     'Preferisce comunicazioni via email nel pomeriggio. Attenta alle finiture naturali e ai tempi di consegna. Ha approvato il render cucina — attende revisione bagno master.',
     '2025', 'Villa Aurora', timezone('utc', now()) - interval '2 days')
  returning id into v_elena;

  insert into public.clients (user_id, slug, name, subtitle, city, phone, email, notes, client_since, active_project, last_contact_at)
  values
    (p_user_id, 'famiglia-bianchi', 'Famiglia Bianchi', 'Cliente privato · Interior design residenziale', 'Lucca', '+39 347 882 1044', 'bianchi.casa@example.it',
     'Famiglia con due bambini — priorità su spazi funzionali e materiali resistenti. Preferiscono riunioni il venerdì mattina.',
     '2024', 'Casa Livia', timezone('utc', now()))
  returning id into v_bianchi;

  insert into public.clients (user_id, slug, name, subtitle, city, phone, email, notes, client_since, active_project, last_contact_at)
  values
    (p_user_id, 'neri-design', 'Neri Design', 'Studio professionale · Progettazione commerciale', 'Prato', '+39 0574 221 908', 'studio@neridesign.it',
     'Studio di architettura partner — richiede consegne tecniche precise e documentazione BIM. Referente: Marco Neri.',
     '2023', 'Studio N12', timezone('utc', now()) - interval '1 day')
  returning id into v_neri;

  insert into public.clients (user_id, slug, name, subtitle, city, phone, email, notes, client_since, active_project, last_contact_at)
  values
    (p_user_id, 'immobiliare-verde', 'Immobiliare Verde', 'Agenzia immobiliare · Sviluppo residenziale', 'Siena', '+39 0577 440 112', 'progetti@immobiliareverde.it',
     'Cliente corporate con più unità immobiliari. Ciclo decisionale lungo — necessario report mensile avanzamento e allineamento con direzione commerciale.',
     '2022', 'Residenza Olmo', timezone('utc', now()) - interval '4 days')
  returning id into v_verde;

  insert into public.clients (user_id, slug, name, subtitle, city, phone, email, notes, client_since, active_project, last_contact_at)
  values
    (p_user_id, 'marco-guidi', 'Marco Guidi', 'Cliente privato · Concept residenziale', 'Pisa', '+39 320 112 4455', 'marco.guidi@example.it',
     'Cliente in fase concept — attento al budget e alle soluzioni modulari.', '2025', 'Loft 27', timezone('utc', now()) - interval '3 days')
  returning id into v_guidi;

  insert into public.clients (user_id, slug, name, subtitle, city, phone, email, notes, client_since, active_project, last_contact_at)
  values
    (p_user_id, 'sara-conti', 'Sara Conti', 'Cliente privato · Ristrutturazione completata', 'Livorno', '+39 338 990 2211', 'sara.conti@example.it',
     'Progetto concluso — disponibile come referenza.', '2023', 'Casa Duna', timezone('utc', now()) - interval '30 days')
  returning id into v_conti;

  -- Projects
  insert into public.projects (user_id, client_id, slug, name, description, location, progress, status, due_date, team_count, docs_count, tasks_count)
  values (p_user_id, v_elena, 'villa-aurora', 'Villa Aurora', 'Ristrutturazione completa · Firenze', 'Firenze', 72, 'In corso', '2026-08-18', 4, 18, 24)
  returning id into v_villa;

  insert into public.projects (user_id, client_id, slug, name, description, location, progress, status, due_date, team_count, docs_count, tasks_count)
  values (p_user_id, v_bianchi, 'casa-livia', 'Casa Livia', 'Interior design · Lucca', 'Lucca', 48, 'Revisione', '2026-08-22', 3, 12, 17)
  returning id into v_livia;

  insert into public.projects (user_id, client_id, slug, name, description, location, progress, status, due_date, team_count, docs_count, tasks_count)
  values (p_user_id, v_neri, 'studio-n12', 'Studio N12', 'Coordinamento · Prato', 'Prato', 31, 'In attesa', '2026-08-29', 5, 9, 11)
  returning id into v_n12;

  insert into public.projects (user_id, client_id, slug, name, description, location, progress, status, due_date, team_count, docs_count, tasks_count)
  values (p_user_id, v_neri, 'showroom-neri', 'Showroom Neri', 'Consulenza materiali · Prato', 'Prato', 55, 'In corso', '2026-09-05', 3, 6, 8)
  returning id into v_showroom;

  insert into public.projects (user_id, client_id, slug, name, description, location, progress, status, due_date, team_count, docs_count, tasks_count)
  values (p_user_id, v_verde, 'residenza-olmo', 'Residenza Olmo', 'Sviluppo residenziale · Siena', 'Siena', 62, 'In corso', '2026-09-06', 6, 26, 32)
  returning id into v_olmo;

  insert into public.projects (user_id, client_id, slug, name, description, location, progress, status, due_date, team_count, docs_count, tasks_count)
  values (p_user_id, v_verde, 'lotto-b', 'Lotto B', 'Progettazione preliminare · Siena', 'Siena', 22, 'Concept', '2026-09-20', 4, 8, 10)
  returning id into v_lotto_b;

  insert into public.projects (user_id, client_id, slug, name, description, location, progress, status, due_date, team_count, docs_count, tasks_count)
  values (p_user_id, v_verde, 'lotto-c', 'Lotto C', 'Concept design · Siena', 'Siena', 15, 'Concept', '2026-10-01', 3, 5, 7)
  returning id into v_lotto_c;

  insert into public.projects (user_id, client_id, slug, name, description, location, progress, status, due_date, team_count, docs_count, tasks_count)
  values (p_user_id, v_guidi, 'loft-27', 'Loft 27', 'Concept residenziale · Pisa', 'Pisa', 18, 'Concept', '2026-09-18', 2, 7, 9)
  returning id into v_loft;

  insert into public.projects (user_id, client_id, slug, name, description, location, progress, status, due_date, team_count, docs_count, tasks_count)
  values (p_user_id, v_conti, 'casa-duna', 'Casa Duna', 'Ristrutturazione completata · Livorno', 'Livorno', 100, 'Concluso', '2026-07-30', 4, 34, 41)
  returning id into v_duna;

  -- Team members (demo roster on Villa Aurora + shared visibility)
  insert into public.project_members (project_id, user_id, display_name, role_title, city, initials, presence_status, status)
  values
    (v_villa, p_user_id, 'Giulia Nicolini', 'Amministratore', 'Firenze', 'GN', 'Disponibile', 'active'),
    (v_villa, null, 'Andrea Rinaldi', 'Project Manager', 'Prato', 'AR', 'In sopralluogo', 'active'),
    (v_villa, null, 'Sara Bianchi', 'Interior Designer', 'Lucca', 'SB', 'Disponibile', 'active'),
    (v_villa, null, 'Luca Moretti', 'Tecnico di cantiere', 'Siena', 'LM', 'In cantiere', 'active');

  insert into public.project_members (project_id, user_id, display_name, role_title, city, initials, presence_status, status)
  select p.id, case when pm.display_name = 'Giulia Nicolini' then p_user_id else null end,
         pm.display_name, pm.role_title, pm.city, pm.initials, pm.presence_status, 'active'
  from (values
    ('Giulia Nicolini', 'Amministratore', 'Firenze', 'GN', 'Disponibile'),
    ('Andrea Rinaldi', 'Project Manager', 'Prato', 'AR', 'In sopralluogo'),
    ('Sara Bianchi', 'Interior Designer', 'Lucca', 'SB', 'Disponibile'),
    ('Luca Moretti', 'Tecnico di cantiere', 'Siena', 'LM', 'In cantiere')
  ) as pm(display_name, role_title, city, initials, presence_status)
  cross join public.projects p
  where p.user_id = p_user_id and p.slug in ('casa-livia', 'studio-n12', 'residenza-olmo');

  -- Activities (tasks)
  insert into public.activities (user_id, project_id, client_id, title, description, due_date, status, priority, assignee_name, project_name)
  values
    (p_user_id, v_villa, v_elena, 'Conferma finiture bagno', 'Confermare con il cliente finitura rubinetteria e colore mobile lavabo prima dell''ordine.', current_date, 'open', 'high', 'Giulia Nicolini', 'Villa Aurora'),
    (p_user_id, v_villa, v_elena, 'Invia revisione tavole esecutive', 'Preparare PDF revisione A12-A18 e inviare al team impianti.', current_date + 1, 'open', 'high', 'Andrea Rinaldi', 'Villa Aurora'),
    (p_user_id, v_livia, v_bianchi, 'Campioni materiali cucina', 'Verificare campioni top, frontali e maniglie.', '2026-08-11', 'open', 'normal', 'Sara Bianchi', 'Casa Livia'),
    (p_user_id, v_n12, v_neri, 'Verbale sopralluogo', 'Chiudere verbale e allegare fotografie.', '2026-08-12', 'open', 'normal', 'Giulia Nicolini', 'Studio N12'),
    (p_user_id, v_olmo, v_verde, 'Richiesta preventivo serramenti', 'Inviare abaco serramenti aggiornato a due fornitori.', '2026-08-14', 'open', 'low', 'Luca Moretti', 'Residenza Olmo'),
    (p_user_id, v_villa, v_elena, 'Invia revisione tavole', 'Villa Aurora · ore 10:00', current_date + 1, 'open', 'high', 'Andrea Rinaldi', 'Villa Aurora'),
    (p_user_id, v_villa, v_elena, 'Carica verbale impianti', 'Villa Aurora · Sopralluogo', '2026-08-12', 'open', 'normal', 'Giulia Nicolini', 'Villa Aurora'),
    (p_user_id, v_livia, v_bianchi, 'Verifica materiali cucina', 'Casa Livia · Campioni', current_date, 'open', 'high', 'Sara Bianchi', 'Casa Livia'),
    (p_user_id, v_livia, v_bianchi, 'Presentazione moodboard', 'Casa Livia · Riunione', '2026-08-15', 'open', 'normal', 'Giulia Nicolini', 'Casa Livia'),
    (p_user_id, v_n12, v_neri, 'Revisione tavole esecutive', 'Studio N12 · Con Marco', current_date - 1, 'open', 'normal', 'Andrea Rinaldi', 'Studio N12'),
    (p_user_id, v_n12, v_neri, 'Aggiornamento computo', 'Studio N12 · Entro venerdì', '2026-08-12', 'open', 'high', 'Giulia Nicolini', 'Studio N12'),
    (p_user_id, v_olmo, v_verde, 'Invio report mensile', 'Residenza Olmo · Direzione', '2026-08-08', 'open', 'high', 'Giulia Nicolini', 'Residenza Olmo');

  -- Documents
  insert into public.documents (user_id, project_id, client_id, name, file_type, status, meta, version, author_name, file_size, slug)
  values
    (p_user_id, v_villa, v_elena, 'Capitolato serramenti.pdf', 'PDF', 'approved', '18 min fa · Giulia', 'v5', 'Giulia Nicolini', '4,2 MB', 'capitolato-serramenti'),
    (p_user_id, v_villa, v_elena, 'Tavola A12 - Cucina.dwg', 'DWG', 'draft', 'Oggi · Andrea', 'v12', 'Andrea Rinaldi', '12,8 MB', null),
    (p_user_id, v_villa, v_elena, 'Render cucina v3.jpg', 'JPG', 'approved', 'Oggi · Cliente approvato', 'v3', 'Sara Bianchi', '8,7 MB', null),
    (p_user_id, v_livia, v_bianchi, 'Moodboard living.pdf', 'PDF', 'draft', 'Oggi · Giulia', 'v2', 'Giulia Nicolini', '2,1 MB', null),
    (p_user_id, v_livia, v_bianchi, 'Computo revisione 04.xlsx', 'XLSX', 'draft', 'Ieri', 'v4', 'Giulia Nicolini', '1,1 MB', null),
    (p_user_id, v_n12, v_neri, 'Verbale sopralluogo 07.pdf', 'PDF', 'draft', 'Ieri', 'v7', 'Luca Moretti', '2,6 MB', null),
    (p_user_id, v_n12, v_neri, 'Tavole esecutive v2.dwg', 'DWG', 'draft', 'Ieri · Andrea', 'v2', 'Andrea Rinaldi', '15,4 MB', null),
    (p_user_id, v_olmo, v_verde, 'Report avanzamento Q3.pdf', 'PDF', 'draft', '4 giorni fa · Giulia', 'v1', 'Giulia Nicolini', '3,8 MB', null);

  -- Calendar events
  insert into public.calendar_events (user_id, project_id, title, description, starts_at, ends_at, event_type, color_class)
  values
    (p_user_id, v_villa, 'Riunione Villa Aurora', null, '2026-08-10 09:30:00+02', '2026-08-10 10:30:00+02', 'meeting', 'roseEvent'),
    (p_user_id, v_livia, 'Sopralluogo Casa Livia', null, '2026-08-11 14:00:00+02', '2026-08-11 16:00:00+02', 'site_visit', 'sandEvent'),
    (p_user_id, v_n12, 'Consegna tavole', null, '2026-08-13 11:30:00+02', '2026-08-13 12:30:00+02', 'delivery', 'charcoalEvent');

  -- Estimates
  insert into public.estimates (user_id, project_id, client_id, name, status, total_amount, issued_at)
  values (p_user_id, v_villa, v_elena, 'Preventivo ristrutturazione completa', 'Approvato', 284500, '2025-03-01')
  returning id into v_est1;

  insert into public.estimates (user_id, project_id, client_id, name, status, total_amount, issued_at)
  values (p_user_id, v_villa, v_elena, 'Extra finiture bagno master', 'In revisione', 12800, '2026-07-01')
  returning id into v_est2;

  insert into public.estimates (user_id, project_id, client_id, name, status, total_amount, issued_at)
  values
    (p_user_id, v_livia, v_bianchi, 'Preventivo interior design', 'Approvato', 96200, '2025-01-15'),
    (p_user_id, v_n12, v_neri, 'Coordinamento Studio N12', 'Approvato', 45000, '2025-02-01'),
    (p_user_id, v_showroom, v_neri, 'Consulenza Showroom', 'Inviato', 18500, '2026-07-01'),
    (p_user_id, v_olmo, v_verde, 'Residenza Olmo — fase 1', 'Approvato', 520000, '2024-11-01'),
    (p_user_id, v_lotto_b, v_verde, 'Lotto B — preliminare', 'In valutazione', 78000, '2026-06-01');

  insert into public.estimate_items (estimate_id, description, quantity, unit, unit_price, amount, sort_order)
  values
    (v_est1, 'Demolizioni e smaltimenti', 1, 'corpo', 28500, 28500, 1),
    (v_est1, 'Impianti elettrici e idraulici', 1, 'corpo', 42000, 42000, 2),
    (v_est1, 'Finiture interne', 1, 'corpo', 214000, 214000, 3);

  insert into public.estimate_items (estimate_id, description, quantity, unit, unit_price, amount, sort_order)
  values (v_est2, 'Rivestimenti e sanitari bagno master', 1, 'corpo', 12800, 12800, 1);

  -- Timeline events
  insert into public.project_timeline_events (user_id, project_id, client_id, title, event_type, occurred_at)
  values
    (p_user_id, v_villa, v_elena, 'Render cucina approvato', 'Messaggio cliente', timezone('utc', now()) - interval '2 days'),
    (p_user_id, v_villa, v_elena, 'Invio revisione preventivo', 'Email', timezone('utc', now()) - interval '4 days'),
    (p_user_id, v_villa, v_elena, 'Riunione di avanzamento', 'Villa Aurora', timezone('utc', now()) - interval '7 days'),
    (p_user_id, v_villa, v_elena, 'Primo sopralluogo completato', 'Visita cantiere', timezone('utc', now()) - interval '14 days'),
    (p_user_id, v_livia, v_bianchi, 'Campioni cucina ricevuti', 'Fornitore', timezone('utc', now())),
    (p_user_id, v_livia, v_bianchi, 'Moodboard living inviato', 'Email', timezone('utc', now()) - interval '1 day'),
    (p_user_id, v_n12, v_neri, 'Tavole esecutive inviate', 'Condivisione', timezone('utc', now()) - interval '1 day'),
    (p_user_id, v_olmo, v_verde, 'Report Q3 condiviso', 'Email', timezone('utc', now()) - interval '4 days');

  -- Materials (sample for Villa Aurora)
  insert into public.materials (user_id, project_id, name, category, supplier, unit, unit_price, quantity, status)
  values
    (p_user_id, v_villa, 'Parquet rovere naturale', 'Pavimenti', 'Listone Giordano', 'mq', 89.00, 120, 'approved'),
    (p_user_id, v_villa, 'Rubinetteria bagno master', 'Sanitari', 'Gessi', 'pz', 420.00, 4, 'pending'),
    (p_user_id, v_villa, 'Serramento finestra cucina', 'Serramenti', 'Finstral', 'pz', 1850.00, 3, 'ordered');

  raise notice 'Demo data seeded successfully for user %', p_user_id;
end;
$$;

grant execute on function public.seed_demo_data(uuid) to authenticated;
