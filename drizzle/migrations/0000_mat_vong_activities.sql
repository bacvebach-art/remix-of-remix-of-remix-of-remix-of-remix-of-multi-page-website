CREATE TABLE public.mv_members (user_id uuid PRIMARY KEY, mainline boolean NOT NULL DEFAULT false, audience text NOT NULL DEFAULT 'public', clan boolean NOT NULL DEFAULT false);
CREATE TABLE public.mv_accounts (user_id uuid PRIMARY KEY, tokens integer NOT NULL DEFAULT 0);
CREATE TABLE public.mv_cases (id integer PRIMARY KEY, name text NOT NULL, start_date date, enabled boolean NOT NULL DEFAULT false);
CREATE TABLE public.mv_clues (id integer PRIMARY KEY, case_id integer NOT NULL REFERENCES public.mv_cases(id), keyword text NOT NULL, tier integer NOT NULL, from_day integer NOT NULL DEFAULT 1, to_day integer, capacity integer NOT NULL, erasable boolean NOT NULL DEFAULT false, reduce_max integer NOT NULL DEFAULT 0, reduced integer NOT NULL DEFAULT 0, erased boolean NOT NULL DEFAULT false, enabled boolean NOT NULL DEFAULT true);
CREATE INDEX mv_clues_case_idx ON public.mv_clues(case_id,keyword);
CREATE TABLE public.mv_batches (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL, case_id integer NOT NULL REFERENCES public.mv_cases(id), keyword text NOT NULL, choices integer[] NOT NULL, consumed boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX mv_batches_user_idx ON public.mv_batches(user_id,created_at DESC);
CREATE INDEX mv_batches_case_idx ON public.mv_batches(case_id);
CREATE TABLE public.mv_receipts (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL, clue_id integer NOT NULL REFERENCES public.mv_clues(id), title text NOT NULL, body text NOT NULL, tier integer NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(user_id,clue_id));
CREATE INDEX mv_receipts_user_idx ON public.mv_receipts(user_id,created_at DESC);
CREATE INDEX mv_receipts_clue_idx ON public.mv_receipts(clue_id);
CREATE TABLE public.mv_events (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL, kind text NOT NULL, tier integer NOT NULL DEFAULT 0, qty integer NOT NULL DEFAULT 1, gold integer NOT NULL DEFAULT 0, tokens integer NOT NULL DEFAULT 0, detail text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX mv_events_user_idx ON public.mv_events(user_id,created_at DESC);
CREATE TABLE public.mv_rumors (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL, content text NOT NULL, scope text NOT NULL, context text NOT NULL, status text NOT NULL DEFAULT 'pending', overreach boolean NOT NULL DEFAULT false, note text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now(), reviewed_at timestamptz);
CREATE INDEX mv_rumors_user_idx ON public.mv_rumors(user_id,created_at DESC);
CREATE INDEX mv_rumors_status_idx ON public.mv_rumors(status,created_at);
CREATE TABLE public.mv_posts (id uuid PRIMARY KEY REFERENCES public.mv_rumors(id), content text NOT NULL, scope text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE public.mv_recipients (post_id uuid NOT NULL REFERENCES public.mv_posts(id), user_id uuid NOT NULL, PRIMARY KEY(post_id,user_id));
CREATE INDEX mv_recipients_user_idx ON public.mv_recipients(user_id,post_id);
CREATE TABLE public.mv_checks (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL, post_id uuid NOT NULL REFERENCES public.mv_posts(id), success boolean NOT NULL, author_name text NOT NULL DEFAULT '', witness boolean NOT NULL DEFAULT false, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX mv_checks_user_idx ON public.mv_checks(user_id,created_at DESC);
CREATE INDEX mv_checks_post_idx ON public.mv_checks(post_id);
CREATE TABLE public.mv_reasonings (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL, case_id integer NOT NULL REFERENCES public.mv_cases(id), content text NOT NULL, links text NOT NULL DEFAULT '', status text NOT NULL DEFAULT 'pending', score numeric, reward integer NOT NULL DEFAULT 0, note text NOT NULL DEFAULT '', created_at timestamptz NOT NULL DEFAULT now(), reviewed_at timestamptz);
CREATE INDEX mv_reasonings_user_idx ON public.mv_reasonings(user_id,created_at DESC);
CREATE INDEX mv_reasonings_case_idx ON public.mv_reasonings(case_id);
CREATE INDEX mv_reasonings_status_idx ON public.mv_reasonings(status,created_at);
GRANT SELECT ON public.mv_members,public.mv_accounts,public.mv_cases,public.mv_clues,public.mv_batches,public.mv_receipts,public.mv_events,public.mv_rumors,public.mv_posts,public.mv_recipients,public.mv_checks,public.mv_reasonings TO authenticated;
GRANT ALL ON public.mv_members,public.mv_accounts,public.mv_cases,public.mv_clues,public.mv_batches,public.mv_receipts,public.mv_events,public.mv_rumors,public.mv_posts,public.mv_recipients,public.mv_checks,public.mv_reasonings TO service_role;
ALTER TABLE public.mv_members ENABLE ROW LEVEL SECURITY; ALTER TABLE public.mv_accounts ENABLE ROW LEVEL SECURITY; ALTER TABLE public.mv_cases ENABLE ROW LEVEL SECURITY; ALTER TABLE public.mv_clues ENABLE ROW LEVEL SECURITY; ALTER TABLE public.mv_batches ENABLE ROW LEVEL SECURITY; ALTER TABLE public.mv_receipts ENABLE ROW LEVEL SECURITY; ALTER TABLE public.mv_events ENABLE ROW LEVEL SECURITY; ALTER TABLE public.mv_rumors ENABLE ROW LEVEL SECURITY; ALTER TABLE public.mv_posts ENABLE ROW LEVEL SECURITY; ALTER TABLE public.mv_recipients ENABLE ROW LEVEL SECURITY; ALTER TABLE public.mv_checks ENABLE ROW LEVEL SECURITY; ALTER TABLE public.mv_reasonings ENABLE ROW LEVEL SECURITY;
CREATE POLICY mv_members_read ON public.mv_members FOR SELECT TO authenticated USING(user_id=(select auth.uid()) OR (select public.has_role((select auth.uid()),'admin')));
CREATE POLICY mv_accounts_read ON public.mv_accounts FOR SELECT TO authenticated USING(user_id=(select auth.uid()) OR (select public.has_role((select auth.uid()),'admin')));
CREATE POLICY mv_cases_read ON public.mv_cases FOR SELECT TO authenticated USING(true);
CREATE POLICY mv_clues_admin ON public.mv_clues FOR SELECT TO authenticated USING((select public.has_role((select auth.uid()),'admin')));
CREATE POLICY mv_batches_read ON public.mv_batches FOR SELECT TO authenticated USING(user_id=(select auth.uid()) OR (select public.has_role((select auth.uid()),'admin')));
CREATE POLICY mv_receipts_read ON public.mv_receipts FOR SELECT TO authenticated USING(user_id=(select auth.uid()) OR (select public.has_role((select auth.uid()),'admin')));
CREATE POLICY mv_events_read ON public.mv_events FOR SELECT TO authenticated USING(user_id=(select auth.uid()) OR (select public.has_role((select auth.uid()),'admin')));
CREATE POLICY mv_rumors_read ON public.mv_rumors FOR SELECT TO authenticated USING(user_id=(select auth.uid()) OR (select public.has_role((select auth.uid()),'admin')));
CREATE POLICY mv_recipients_read ON public.mv_recipients FOR SELECT TO authenticated USING(user_id=(select auth.uid()) OR (select public.has_role((select auth.uid()),'admin')));
CREATE POLICY mv_posts_read ON public.mv_posts FOR SELECT TO authenticated USING(scope='public' OR id IN(select post_id from public.mv_recipients where user_id=(select auth.uid())) OR (select public.has_role((select auth.uid()),'admin')));
CREATE POLICY mv_checks_read ON public.mv_checks FOR SELECT TO authenticated USING(user_id=(select auth.uid()) OR (select public.has_role((select auth.uid()),'admin')));
CREATE POLICY mv_reasonings_read ON public.mv_reasonings FOR SELECT TO authenticated USING(user_id=(select auth.uid()) OR (select public.has_role((select auth.uid()),'admin')));
INSERT INTO public.mv_cases(id,name) VALUES (1,'Hậu cung & Chùa Thái Bình Đạo'),(2,'Oan án Cao gia & Yến tiệc thích khách'),(3,'Lâm Bách & Thượng gia (Thanh Châu)'),(4,'Hoàng Hà – Bá gia, Lý Hiểu & Trần Tiêu'),(5,'Tiền giả, Phủ Bạc & Kế Sinh Kim');
WITH source AS (SELECT n, ((n-1)/24)+1 AS c, ((n-1)%24) AS p FROM generate_series(1,120) n), specs AS (SELECT ARRAY[30,30,25,20,25,25,30,25,18,18,15,15,15,12,20,18,12,12,10,10,12,10,15,15,30,30,25,25,25,25,30,25,18,15,15,14,14,15,20,20,12,12,10,10,10,10,15,15,30,30,25,25,25,25,30,25,18,15,15,16,14,15,20,20,12,10,12,10,12,10,15,15,30,30,25,25,25,25,30,25,18,18,15,15,15,14,20,20,12,12,10,10,12,10,15,15,30,30,25,25,25,25,30,25,18,15,15,15,14,15,20,20,12,12,10,10,10,10,15,15] AS cap, ARRAY[1,1,1,1,1,1,1,1,1,2,2,2,2,2,1,1,3,3,4,4,3,4,1,1,1,1,1,1,1,1,1,1,1,2,2,2,3,2,1,1,3,3,3,3,4,4,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,1,1,3,3,3,4,3,4,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,1,1,3,3,3,4,3,4,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,1,1,3,3,3,3,4,4,1,1] AS fd, ARRAY[null,null,null,4,null,null,null,null,5,5,6,6,6,5,null,null,7,7,7,7,7,7,null,null,null,null,4,null,null,null,null,null,5,5,5,6,6,6,null,null,7,7,7,7,7,7,null,null,null,null,4,null,null,null,null,null,5,5,6,5,6,6,null,null,7,7,7,7,7,7,null,null,null,null,null,null,null,null,null,null,5,5,6,6,6,6,null,null,7,7,7,7,7,7,null,null,null,null,4,4,5,null,null,null,5,5,5,6,6,6,null,null,7,7,7,7,7,7,null,null]::integer[] AS td, ARRAY[0,0,0,0,0,0,0,0,10,10,8,0,8,0,0,0,0,0,5,5,6,0,0,0,0,0,0,0,0,0,0,0,10,8,8,7,7,0,0,0,6,6,0,5,0,0,0,0,0,0,0,0,0,0,0,0,10,8,0,8,7,7,0,0,6,5,6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,9,0,8,0,7,0,0,0,0,5,5,6,5,0,0,0,0,0,0,0,0,0,0,0,8,8,7,7,8,0,0,6,0,5,5,5,5,0,0] AS rm, ARRAY['Hậu cung ma nữ','Cung nhân A Trúc','Chùa Thái Bình','Bảo vật hoàng cung','Oan án Cao gia','Binh biến Hà Tây','Lâm Bách Thanh Châu','Thân phận Lâm Bách','Âm mưu Thanh Châu','Long Vương Hoàng Hà','Bá phủ đê điều','Bí mật Lý Hiểu','Kim Sinh Phủ Bạc','Đường dây Sinh Kim','Kế hoạch Sinh Kim'] AS kw)
INSERT INTO public.mv_clues(id,case_id,keyword,tier,from_day,to_day,capacity,erasable,reduce_max,enabled) SELECT n,c,kw[((n-1)/8)+1],(p/8)+1,fd[n],td[n],cap[n],n=ANY(ARRAY[9,10,11,13,19,20,21,33,34,35,36,37,41,42,44,57,58,60,61,62,65,66,67,82,84,86,91,92,93,94,106,107,108,109,110,113,115,116,117,118]),rm[n],p NOT IN(6,7,14,15,22,23) FROM source CROSS JOIN specs;
CREATE FUNCTION public.mv_week_start(_hour integer DEFAULT 0) RETURNS timestamptz LANGUAGE sql STABLE SET search_path=public AS $$ SELECT ((date_trunc('week', now() AT TIME ZONE 'Asia/Ho_Chi_Minh' - interval '4 days' - make_interval(hours=>_hour)) + interval '4 days' + make_interval(hours=>_hour)) AT TIME ZONE 'Asia/Ho_Chi_Minh') $$;
CREATE FUNCTION public.mv_action(_user uuid,_action text,_data jsonb DEFAULT '{}'::jsonb) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
DECLARE a public.temple_accounts; m public.mv_members; c public.mv_clues; b public.mv_batches; r public.mv_rumors; s public.mv_reasonings; ca public.mv_cases; ids integer[]; cost integer; q integer; v integer; n integer; target uuid; success boolean; reward integer; sc numeric; nm text; rid uuid; tier integer; admin_action boolean;
BEGIN
PERFORM pg_advisory_xact_lock(714932);
IF NOT EXISTS(select 1 from public.profiles where id=_user) THEN RAISE EXCEPTION 'NO_ACCOUNT'; END IF;
INSERT INTO public.mv_members(user_id) VALUES(_user) ON CONFLICT DO NOTHING;
INSERT INTO public.mv_accounts(user_id) VALUES(_user) ON CONFLICT DO NOTHING;
SELECT * INTO a FROM public.temple_accounts WHERE user_id=_user FOR UPDATE;
IF NOT FOUND THEN RAISE EXCEPTION 'NO_ACCOUNT'; END IF;
SELECT * INTO m FROM public.mv_members WHERE user_id=_user;
admin_action:=_action IN('grant','member','case','clue','review_rumor','score');
IF admin_action AND NOT public.has_role(_user,'admin') THEN RAISE EXCEPTION 'FORBIDDEN'; END IF;
IF _action IN('batch','buy','erase','reduce','reason') AND NOT m.mainline THEN RAISE EXCEPTION 'MAINLINE'; END IF;
IF _action='batch' THEN
SELECT * INTO ca FROM public.mv_cases WHERE id=(_data->>'caseId')::integer;
IF NOT ca.enabled OR ca.start_date IS NULL OR ca.start_date>(now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date THEN RAISE EXCEPTION 'CASE_CLOSED'; END IF;
SELECT * INTO b FROM public.mv_batches WHERE user_id=_user AND case_id=ca.id AND keyword=_data->>'keyword' AND NOT consumed ORDER BY created_at DESC LIMIT 1;
IF FOUND THEN RETURN jsonb_build_object('batchId',b.id,'choices',b.choices); END IF;
v:=(now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date-ca.start_date+1;
SELECT array_agg(id) INTO ids FROM (SELECT x.id FROM public.mv_clues x WHERE x.case_id=ca.id AND x.keyword=_data->>'keyword' AND x.enabled AND NOT x.erased AND x.from_day<=v AND (x.to_day IS NULL OR x.to_day>=v) AND (SELECT count(*) FROM public.mv_receipts WHERE clue_id=x.id)<x.capacity-x.reduced AND NOT EXISTS(SELECT 1 FROM public.mv_receipts WHERE user_id=_user AND clue_id=x.id) ORDER BY random() LIMIT 6) z;
IF coalesce(array_length(ids,1),0)<6 THEN RAISE EXCEPTION 'NOT_ENOUGH_BOXES'; END IF;
INSERT INTO public.mv_batches(user_id,case_id,keyword,choices) VALUES(_user,ca.id,_data->>'keyword',ids) RETURNING id INTO rid;
RETURN jsonb_build_object('batchId',rid,'choices',ids);
ELSIF _action='buy' THEN
SELECT * INTO b FROM public.mv_batches WHERE id=(_data->>'batchId')::uuid AND user_id=_user FOR UPDATE;
IF NOT FOUND OR b.consumed OR NOT ((_data->>'clueId')::integer=ANY(b.choices)) THEN RAISE EXCEPTION 'BATCH_USED'; END IF;
SELECT * INTO c FROM public.mv_clues WHERE id=(_data->>'clueId')::integer FOR UPDATE;
SELECT * INTO ca FROM public.mv_cases WHERE id=c.case_id;
v:=(now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date-ca.start_date+1;
IF NOT ca.enabled OR ca.start_date IS NULL OR NOT c.enabled OR c.erased OR v<c.from_day OR (c.to_day IS NOT NULL AND v>c.to_day) OR (SELECT count(*) FROM public.mv_receipts WHERE clue_id=c.id)>=c.capacity-c.reduced THEN RAISE EXCEPTION 'CLUE_UNAVAILABLE'; END IF;
IF EXISTS(SELECT 1 FROM public.mv_receipts WHERE user_id=_user AND clue_id=c.id) THEN RAISE EXCEPTION 'ALREADY_OWNED'; END IF;
UPDATE public.mv_accounts SET tokens=tokens-c.tier WHERE user_id=_user AND tokens>=c.tier;
IF NOT FOUND THEN RAISE EXCEPTION 'NO_TOKENS'; END IF;
INSERT INTO public.mv_receipts(user_id,clue_id,title,body,tier) VALUES(_user,c.id,_data->>'title',_data->>'body',c.tier);
UPDATE public.mv_batches SET consumed=true WHERE id=b.id;
INSERT INTO public.mv_events(user_id,kind,tier,tokens,detail) VALUES(_user,'buy',c.tier,-c.tier,_data->>'title');
ELSIF _action IN('erase','reduce') THEN
SELECT * INTO c FROM public.mv_clues WHERE id=(_data->>'clueId')::integer FOR UPDATE;
IF NOT FOUND OR NOT EXISTS(SELECT 1 FROM public.mv_receipts WHERE user_id=_user AND clue_id=c.id) THEN RAISE EXCEPTION 'NOT_OWNED'; END IF;
SELECT * INTO ca FROM public.mv_cases WHERE id=c.case_id;
v:=(now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date-ca.start_date+1;
IF NOT ca.enabled OR ca.start_date IS NULL OR c.erased OR v<c.from_day OR (c.to_day IS NOT NULL AND v>c.to_day) THEN RAISE EXCEPTION 'CLUE_UNAVAILABLE'; END IF;
IF _action='erase' THEN
IF NOT c.erasable THEN RAISE EXCEPTION 'CANNOT_ERASE'; END IF;
IF EXISTS(SELECT 1 FROM public.mv_events WHERE user_id=_user AND kind='erase' AND created_at>=public.mv_week_start(9)) THEN RAISE EXCEPTION 'WEEK_LIMIT'; END IF;
cost:=(ARRAY[100,150,300])[c.tier]; q:=1; UPDATE public.mv_clues SET erased=true WHERE id=c.id;
ELSE
q:=(_data->>'qty')::integer;
IF q IS NULL OR q<1 OR c.reduce_max=0 OR c.reduced+q>c.reduce_max OR c.capacity-c.reduced-q<(SELECT count(*) FROM public.mv_receipts WHERE clue_id=c.id) THEN RAISE EXCEPTION 'REDUCE_CAP'; END IF;
SELECT coalesce(sum(qty),0) INTO n FROM public.mv_events WHERE user_id=_user AND kind='reduce' AND tier=c.tier AND created_at>=public.mv_week_start(9);
IF n+q>(ARRAY[3,3,1])[c.tier] THEN RAISE EXCEPTION 'WEEK_LIMIT'; END IF;
cost:=q*(ARRAY[10,15,50])[c.tier]; UPDATE public.mv_clues SET reduced=reduced+q WHERE id=c.id;
END IF;
IF a.gold<cost THEN RAISE EXCEPTION 'NO_GOLD'; END IF;
UPDATE public.temple_accounts SET gold=gold-cost,updated_at=now() WHERE user_id=_user;
INSERT INTO public.mv_events(user_id,kind,tier,qty,gold,detail) VALUES(_user,_action,c.tier,q,-cost,c.id::text);
ELSIF _action='rumor' THEN
IF EXISTS(SELECT 1 FROM public.mv_rumors WHERE user_id=_user AND created_at>=public.mv_week_start()) THEN RAISE EXCEPTION 'WEEK_LIMIT'; END IF;
cost:=CASE _data->>'scope' WHEN 'public' THEN 50 WHEN 'harem' THEN 60 WHEN 'officials' THEN 40 WHEN 'clans' THEN 35 ELSE NULL END;
IF cost IS NULL THEN RAISE EXCEPTION 'INVALID'; END IF;
IF a.gold<cost THEN RAISE EXCEPTION 'NO_GOLD'; END IF;
UPDATE public.temple_accounts SET gold=gold-cost,updated_at=now() WHERE user_id=_user;
INSERT INTO public.mv_rumors(user_id,content,scope,context) VALUES(_user,_data->>'content',_data->>'scope',_data->>'context');
INSERT INTO public.mv_events(user_id,kind,gold,detail) VALUES(_user,'rumor',-cost,_data->>'scope');
ELSIF _action='check' THEN
SELECT * INTO r FROM public.mv_rumors WHERE id=(_data->>'postId')::uuid AND status='approved';
IF NOT FOUND OR NOT EXISTS(SELECT 1 FROM public.mv_posts p WHERE p.id=r.id AND (p.scope='public' OR EXISTS(SELECT 1 FROM public.mv_recipients WHERE post_id=p.id AND user_id=_user))) THEN RAISE EXCEPTION 'FORBIDDEN'; END IF;
IF (SELECT count(*) FROM public.mv_checks WHERE user_id=_user AND created_at>=public.mv_week_start())>=2 THEN RAISE EXCEPTION 'WEEK_LIMIT'; END IF;
cost:=CASE r.scope WHEN 'public' THEN 70 WHEN 'harem' THEN 80 WHEN 'officials' THEN 60 ELSE 55 END;
IF a.gold<cost THEN RAISE EXCEPTION 'NO_GOLD'; END IF;
success:=random()<CASE WHEN r.overreach THEN 0.9 ELSE 0.5 END;
SELECT character_name INTO nm FROM public.profiles WHERE id=r.user_id;
UPDATE public.temple_accounts SET gold=gold-cost,updated_at=now() WHERE user_id=_user;
INSERT INTO public.mv_checks(user_id,post_id,success,author_name,witness) VALUES(_user,r.id,success,CASE WHEN success THEN coalesce(nullif(nm,''),'Nhân vật chưa đặt tên') ELSE '' END,r.scope IN('harem','officials')) RETURNING id INTO rid;
INSERT INTO public.mv_events(user_id,kind,gold,detail) VALUES(_user,'check',-cost,r.id::text);
RETURN jsonb_build_object('id',rid,'success',success,'authorName',CASE WHEN success THEN coalesce(nullif(nm,''),'Nhân vật chưa đặt tên') ELSE '' END,'witness',r.scope IN('harem','officials'));
ELSIF _action='reason' THEN
IF (SELECT count(*) FROM public.mv_reasonings WHERE user_id=_user AND created_at>=public.mv_week_start())>=2 THEN RAISE EXCEPTION 'WEEK_LIMIT'; END IF;
IF NOT EXISTS(SELECT 1 FROM public.mv_cases WHERE id=(_data->>'caseId')::integer AND enabled AND start_date IS NOT NULL AND start_date<=(now() AT TIME ZONE 'Asia/Ho_Chi_Minh')::date) THEN RAISE EXCEPTION 'CASE_CLOSED'; END IF;
INSERT INTO public.mv_reasonings(user_id,case_id,content,links) VALUES(_user,(_data->>'caseId')::integer,_data->>'content',coalesce(_data->>'links',''));
ELSIF _action='grant' THEN
target:=(_data->>'userId')::uuid; q:=(_data->>'tokens')::integer;
IF NOT EXISTS(SELECT 1 FROM public.profiles WHERE id=target) OR q IS NULL OR abs(q)>1000000 THEN RAISE EXCEPTION 'INVALID'; END IF;
INSERT INTO public.mv_accounts(user_id) VALUES(target) ON CONFLICT DO NOTHING;
UPDATE public.mv_accounts SET tokens=tokens+q WHERE user_id=target AND tokens+q>=0;
IF NOT FOUND THEN RAISE EXCEPTION 'NO_TOKENS'; END IF;
INSERT INTO public.mv_events(user_id,kind,tokens,detail) VALUES(target,'grant',q,coalesce(_data->>'note',''));
ELSIF _action='member' THEN
target:=(_data->>'userId')::uuid;
IF NOT EXISTS(SELECT 1 FROM public.profiles WHERE id=target) OR (_data->>'audience') NOT IN('public','harem','officials') THEN RAISE EXCEPTION 'INVALID'; END IF;
INSERT INTO public.mv_members(user_id,mainline,audience,clan) VALUES(target,(_data->>'mainline')::boolean,_data->>'audience',(_data->>'clan')::boolean) ON CONFLICT(user_id) DO UPDATE SET mainline=excluded.mainline,audience=excluded.audience,clan=excluded.clan;
ELSIF _action='case' THEN
UPDATE public.mv_cases SET start_date=nullif(_data->>'startDate','')::date,enabled=(_data->>'enabled')::boolean WHERE id=(_data->>'caseId')::integer;
UPDATE public.mv_batches SET consumed=true WHERE case_id=(_data->>'caseId')::integer;
ELSIF _action='clue' THEN
UPDATE public.mv_clues SET enabled=(_data->>'enabled')::boolean WHERE id=(_data->>'clueId')::integer;
ELSIF _action='review_rumor' THEN
SELECT * INTO r FROM public.mv_rumors WHERE id=(_data->>'id')::uuid FOR UPDATE;
IF NOT FOUND OR r.status<>'pending' THEN RAISE EXCEPTION 'ALREADY_REVIEWED'; END IF;
IF (_data->>'approve')::boolean THEN
UPDATE public.mv_rumors SET status='approved',overreach=(_data->>'overreach')::boolean,note=coalesce(_data->>'note',''),reviewed_at=now() WHERE id=r.id;
INSERT INTO public.mv_posts(id,content,scope) VALUES(r.id,r.content,r.scope);
IF r.scope IN('harem','officials') THEN INSERT INTO public.mv_recipients(post_id,user_id) SELECT r.id,user_id FROM public.mv_members WHERE audience=r.scope;
ELSIF r.scope='clans' THEN INSERT INTO public.mv_recipients(post_id,user_id) SELECT r.id,user_id FROM public.mv_members WHERE clan ORDER BY random() LIMIT 15; END IF;
ELSE UPDATE public.mv_rumors SET status='rejected',note=coalesce(_data->>'note',''),reviewed_at=now() WHERE id=r.id; END IF;
ELSIF _action='score' THEN
SELECT * INTO s FROM public.mv_reasonings WHERE id=(_data->>'id')::uuid FOR UPDATE;
IF NOT FOUND OR s.status<>'pending' THEN RAISE EXCEPTION 'ALREADY_REVIEWED'; END IF;
sc:=(_data->>'score')::numeric;
IF sc IS NULL OR sc<0 OR sc>10 THEN RAISE EXCEPTION 'INVALID'; END IF;
reward:=CASE WHEN sc=10 THEN 300 WHEN sc>=9 THEN 200 WHEN sc>=8 THEN 100 WHEN sc>=7 THEN 70 WHEN sc>=6 THEN 50 WHEN sc>=5 THEN 35 ELSE 0 END;
UPDATE public.mv_reasonings SET status='scored',score=sc,reward=reward,note=coalesce(_data->>'note',''),reviewed_at=now() WHERE id=s.id;
UPDATE public.temple_accounts SET gold=gold+reward,updated_at=now() WHERE user_id=s.user_id;
INSERT INTO public.mv_events(user_id,kind,gold,detail) VALUES(s.user_id,'reward',reward,s.id::text);
ELSE RAISE EXCEPTION 'INVALID'; END IF;
RETURN jsonb_build_object('ok',true);
END; $$;
REVOKE ALL ON FUNCTION public.mv_action(uuid,text,jsonb) FROM public,anon,authenticated; GRANT EXECUTE ON FUNCTION public.mv_action(uuid,text,jsonb) TO service_role;
REVOKE ALL ON FUNCTION public.mv_week_start(integer) FROM public,anon; GRANT EXECUTE ON FUNCTION public.mv_week_start(integer) TO authenticated,service_role;
CREATE OR REPLACE FUNCTION public.temple_apply_spin(_user uuid,_prize text,_detail text,_silver integer,_gold integer) RETURNS integer LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE v integer; t integer; BEGIN UPDATE public.temple_accounts SET spins=spins-1,silver=silver+_silver,gold=gold+_gold,updated_at=now() WHERE user_id=_user AND spins>0 RETURNING spins INTO v; IF NOT FOUND THEN RAISE EXCEPTION 'NO_SPINS'; END IF; INSERT INTO public.temple_spins(user_id,prize,detail,silver,gold) VALUES(_user,_prize,_detail,_silver,_gold); t:=CASE _prize WHEN '1 MẬT VỌNG LỆNH' THEN 1 WHEN '2 MẬT VỌNG LỆNH' THEN 2 ELSE 0 END; IF t>0 THEN INSERT INTO public.mv_accounts(user_id,tokens) VALUES(_user,t) ON CONFLICT(user_id) DO UPDATE SET tokens=public.mv_accounts.tokens+t; INSERT INTO public.mv_events(user_id,kind,tokens,detail) VALUES(_user,'spin',t,_prize); END IF; RETURN v; END; $$;