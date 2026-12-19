-- Signups and launched businesses by where the signup started. Run it in the
-- Supabase SQL editor (read only). Sources look like "page:button"; see
-- apps/swathbook-web/src/libs/marketing/signup-source.ts.
-- "unknown" covers accounts from before tracking, direct visits and customers
-- who signed in to see their bookings.
select
    coalesce(u.raw_user_meta_data ->> 'signup_source', 'unknown') as source,
    count(*) as signups,
    count(*) filter (where u.email_confirmed_at is not null) as confirmed,
    count(*) filter (where b.launched) as launched_a_business,
    round(100.0 * count(*) filter (where b.launched) / count(*), 1) as launched_percent
from auth.users u
left join lateral (
    select true as launched
    from public.businesses
    where owner_id = u.id and onboarding_completed_at is not null
    limit 1
) b on true
where u.created_at >= now() - interval '90 days'
group by 1
order by signups desc;
