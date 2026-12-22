export type Category = 'Warehouse' | 'Storage space' | 'Office space' | 'Parking space' | 'Industrial shed' | 'Commercial space';
export type ListingStatus = 'Draft' | 'Under review' | 'Changes required' | 'Rejected' | 'Live' | 'Paused' | 'Unavailable' | 'Archived' | 'Suspended';
export interface Hist { at: number; by: string; text: string }
export interface Listing {
  id: string; name: string; type: Category; locality: string; address: string; pin: string; landmark: string; city: string; state: string;
  total: number; area: number; minArea: number; partial: boolean; rent: number; deposit: number; maint: number; extra: string; negotiable: boolean;
  from: string; minMonths: number; floor: string; ceiling: number; road: number; truck: string; amenities: string[]; desc: string; ownership: string;
  owner: string; status: ListingStatus; verified: boolean; folder: string; uploads: { id: string; src: string; alt: string }[]; order: string[];
  created: number; published: number; step: number; declared: boolean; docs: string[]; reason: string; views: number[]; saves: number; history: Hist[]; pt?: [number, number];
}
export interface User {
  id: string; name: string; email: string; phone: string; photo: boolean; seeker: boolean; partner: boolean; status: 'Active' | 'Suspended'; joined: number;
  kind: 'Individual' | 'Business'; biz: string; locality: string; about: string; relation: string; need: { type: string; area: string; budget: string; from: string };
  prefs: { enquiries: boolean; visits: boolean; messages: boolean; offers: boolean }; blocked: string[]; verifiedContact: boolean;
}
export type EnqStatus = 'Awaiting response' | 'Accepted' | 'Declined' | 'Withdrawn' | 'Expired' | 'Closed';
export interface Enquiry { id: string; listing: string; seeker: string; owner: string; area: number; from: string; months: number; kind: string; biz: string; msg: string; status: EnqStatus; at: number; updated: number; reason: string; history: Hist[] }
export type VisitStatus = 'Requested' | 'New time suggested' | 'Confirmed' | 'Completed' | 'Cancelled';
export interface Visit { id: string; listing: string; seeker: string; owner: string; date: string; slot: string; alt?: { date: string; slot: string; by: 'seeker' | 'partner' }; msg: string; status: VisitStatus; at: number; updated: number; reason: string; history: Hist[] }
export interface Msg { id: string; from: string; text: string; image?: string; at: number; state: 'Sent' | 'Delivered' | 'Read' }
export interface Thread { id: string; listing: string; seeker: string; owner: string; msgs: Msg[]; unread: Record<string, number> }
export type Side = 'seeker' | 'partner' | 'admin';
export interface Notif { id: string; to: string; side: Side; kind: 'Enquiries' | 'Visits' | 'Messages' | 'Listings' | 'Payments'; title: string; text: string; link: string; at: number; read: boolean }
export interface Verification { id: string; listing: string; owner: string; at: number; status: 'Pending' | 'Approved' | 'Rejected' | 'More information needed'; docs: { kind: string; file: string }[]; payment: string; reason: string; checks: string[]; history: Hist[] }
export interface Promotion { id: string; listing: string; owner: string; plan: string; start: number; end: number; payment: string; days: number[]; clicks: number }
export interface Payment { id: string; txn: string; user: string; listing: string; kind: 'Verification' | 'Promotion'; plan: string; amount: number; method: string; at: number; status: 'Successful' | 'Failed'; refund: '' | 'Requested' | 'Refunded' }
export interface Report { id: string; target: 'Listing' | 'User'; ref: string; by: string; reason: string; text: string; evidence: string; at: number; status: 'Open' | 'In review' | 'Resolved' | 'Dismissed'; reviewer: string; history: Hist[] }
export interface Ticket { id: string; user: string; email: string; subject: string; topic: string; priority: 'Low' | 'Normal' | 'High'; status: 'Open' | 'In progress' | 'Resolved'; at: number; msgs: { by: string; text: string; at: number }[] }
export interface Admin { id: string; name: string; email: string; role: 'Super admin' | 'Reviewer' | 'Support'; status: 'Active' | 'Disabled' }
export interface Plan { id: string; name: string; price: number; days: number; text: string }
export interface Settings { verifyPrice: number; plans: Plan[]; categories: { name: Category; on: boolean }[]; localities: { name: string; on: boolean }[]; notify: { listings: boolean; reports: boolean; payments: boolean }; twoStep: boolean; timeout: number; perms: Record<string, string[]> }
export interface SavedSearch { id: string; name: string; query: string; at: number }
export interface DB {
  v: number; users: User[]; admins: Admin[]; listings: Listing[]; enquiries: Enquiry[]; visits: Visit[]; threads: Thread[]; notifs: Notif[]; verifs: Verification[]; promos: Promotion[];
  payments: Payment[]; reports: Report[]; tickets: Ticket[]; audit: Hist[]; settings: Settings; saved: Record<string, string[]>; area: string; geo: [number, number] | null; compare: string[]; recent: string[]; searches: string[]; savedSearches: Record<string, SavedSearch[]>;
}
