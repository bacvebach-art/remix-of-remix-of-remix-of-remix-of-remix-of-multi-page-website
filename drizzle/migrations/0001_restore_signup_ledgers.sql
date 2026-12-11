CREATE TRIGGER on_auth_user_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
INSERT INTO public.profiles(id,email) SELECT id,email FROM auth.users ON CONFLICT(id) DO NOTHING;
INSERT INTO public.temple_accounts(user_id) SELECT id FROM public.profiles ON CONFLICT(user_id) DO NOTHING;
INSERT INTO public.user_roles(user_id,role) SELECT u.id,'admin'::public.app_role FROM auth.users u WHERE u.email IS NOT NULL AND EXISTS(SELECT 1 FROM public.qtv_emails q WHERE lower(q.email)=lower(u.email)) ON CONFLICT DO NOTHING;