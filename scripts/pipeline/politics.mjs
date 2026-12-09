// Political news goes first on /news/, the home page news block and the Friday email (Jeff, Nov 15 2026).
// Political = council and election stories, plus any other story whose headline is about government: budgets, taxes,
// bylaws, council, the mayor, MLAs, MPs, Ottawa or Victoria. A story can override the rule with "politics": true or false.
const SECTIONS = new Set(['council', 'vote']);
const GOV = /\b(budget|property tax|taxes|council|councill?or|mayor|bylaws?|referendum|elect(ed|ion)|MLA|MP|ministers?|premier|Ottawa|Victoria|federal|provincial|legislature|parliament|government|Province|regional district|District of Squamish formally)\b/i;
// Things the District itself does, whatever section the story sits in (Nov 26 2026): an emergency declared by the
// District, and reports on the Province's housing target.
const CIVIC = /\b(declares?|declared) (a )?(local )?(state of )?emergency\b|\bhousing targets?\b|\btarget of \d/i;
// A story written from a council meeting is politics even when its headline names no government word, e.g.
// "Sewer 8.8%, garbage 8.3%: what Squamish's new utility rates could cost you" (Dec 9 2026, Jeff).
const FROM_MEETING = (st) => Array.isArray(st.checked_meetings) && st.checked_meetings.length > 0;
export const isPolitics = (st) => (typeof st.politics === 'boolean' ? st.politics : SECTIONS.has(st.s) || CIVIC.test(st.head || '') || (st.s !== 'safety' && st.s !== 'weather' && (GOV.test(st.head || '') || FROM_MEETING(st))));
