import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createHashRouter, type RouteObject } from 'react-router-dom';
import './styles/fonts.css';
import './styles/base.css';
import './styles/v3.css';
import './styles/v4.css';
import './styles/versions.css';
import './styles/versions2.css';
import './styles/bento.css';
import { StoreProvider } from './lib/store';
import { AdminShell, NeedUser, Partner, Root, Site } from './components/shells';
import * as A from './pages/auth';
import * as P from './pages/public';
import { Explore } from './pages/explore';
import { Property } from './pages/property';
import * as S from './pages/seeker';
import * as O from './pages/partner';
import { Add } from './pages/wizard';
import * as X from './pages/admin';
import * as I from './pages/info';

const err = <P.NotFound kind="500" />;
const r = (path: string, element: React.ReactNode): RouteObject => ({ path, element });
const router = createHashRouter([{ element: <Root />, errorElement: err, children: [
  { element: <Site hero />, children: [r('/', <P.Landing />)] },
  { element: <Site />, children: [
    r('/explore', <Explore />), r('/property/:id', <Property />), r('/compare', <S.ComparePage />), r('/for-partners', <P.ForPartners />), r('/how-it-works', <I.HowPage />), r('/pricing', <I.PricingPage />), r('/faq', <I.FaqPage />), r('/help', <I.Help />), r('/support', <I.Support />), r('/support/new', <I.NewTicket />), r('/report', <I.NewTicket report />), r('/cookies', <I.Cookies />),
    ...['about', 'terms', 'privacy', 'refunds', 'listing-guidelines', 'verification-guidelines', 'account-deletion'].map((k) => r('/' + k, <I.Info key={k} k={k} />)),
    { element: <NeedUser />, children: [r('/home', <S.Home />), r('/saved', <S.Saved />), r('/activity', <S.ActivityPage />), r('/messages/:id?', <S.Messages side="seeker" />), r('/notifications', <S.Notifications side="seeker" />), r('/account/:section?', <S.Account />), r('/support/tickets/:id', <I.TicketPage />)] },
    r('*', <P.NotFound />),
  ] },
  r('/login', <A.Login />), r('/login/otp', <A.OtpLogin />), r('/signup', <A.Signup />), r('/verify', <A.Verify />), r('/forgot', <A.Forgot />), r('/reset', <A.Reset />), r('/role', <A.Role />), r('/onboarding/seeker', <A.SeekerOn />), r('/onboarding/partner', <A.PartnerOn />), r('/admin/login', <A.AdminLogin />), r('/admin/forgot', <A.AdminLogin />),
  { path: '/partner', element: <Partner />, children: [
    { index: true, element: <O.PHome /> }, r('listings', <O.PListings />), r('add/:id?', <Add />), r('preview/:id', <O.PPreview />), r('enquiries', <O.PEnquiries />), r('visits', <O.PVisits />), r('messages/:id?', <S.Messages side="partner" />), r('promotions', <O.Promotions />), r('boost/:id?', <O.Boost />), r('verification', <O.Verification />), r('verify/:id?', <O.Verify />), r('notifications', <S.Notifications side="partner" />), r('account/:section?', <O.PAccount />), r('*', <P.NotFound />),
  ] },
  { path: '/admin', element: <AdminShell />, children: [
    { index: true, element: <X.AOver /> }, r('listings', <X.AListings />), r('listings/:id', <X.AListing />), r('verification', <X.AVerifs />), r('verification/:id', <X.AVerif />), r('seekers', <X.AUsers kind="seekers" />), r('seekers/:id', <X.AUser kind="seekers" />), r('partners', <X.AUsers kind="partners" />), r('partners/:id', <X.AUser kind="partners" />), r('enquiries', <X.AEnqs />), r('enquiries/:id', <X.AEnq />), r('visits', <X.AVisits />), r('visits/:id', <X.AVisit />), r('reports', <X.AReports />), r('reports/:id', <X.AReport />), r('promotions', <X.APromos />), r('promotions/:id', <X.APromo />), r('payments', <X.APays />), r('payments/:id', <X.APay />), r('revenue', <X.ARevenue />), r('support', <X.ATickets />), r('support/:id', <X.ATicket />), r('audit', <X.AAudit />), r('settings', <X.ASettings />), r('notifications', <S.Notifications side="admin" />), r('*', <P.NotFound />),
  ] },
] }]);
createRoot(document.getElementById('root')!).render(<StrictMode><StoreProvider><RouterProvider router={router} /></StoreProvider></StrictMode>);
