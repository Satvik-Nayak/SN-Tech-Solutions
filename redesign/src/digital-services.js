// Original SN Tech Solutions service descriptions based on the reference's public service categories.
// Existing rates are linked by ID rather than repeated in the service records.
const digital=(id,title,description,included,category,relatedPlans='',digitalFeatured=false)=>({
 id,type:'services',title,category,description,included:included.join('\n'),relatedPlans,digitalFeatured,image:'/images/software.jpg',published:true
});
const web='Custom Development & IT Solutions',marketing='Marketing & Advertising';
export const extraDigitalServices=[
 digital('landing-page-development','Landing Page Development','Build campaign-focused pages that make it easy for interested visitors to take the next step.',['Custom single-page layout and brand styling','Clear calls to action and enquiry capture','Mobile and performance checks','Campaign tracking setup when requested'],web,'website-plans'),
 digital('website-redesign','Website Redesign & Modernization','Refresh an outdated website without losing the information, search visibility and customer pathways that matter.',['Audit existing content and functionality','Responsive visual refresh and navigation','Content migration, redirects and launch checks','Accessibility and performance improvements'],web,'website-plans'),
 digital('google-business-management','Google Business Profile Management','Maintain your eligible business profile so customers have accurate information when they find you locally.',['Business details, photos and service updates','Profile posts and review response assistance','Local listing checks and insights','AI-assisted reply drafts with human approval, when requested'],marketing,'addon-gbp',true),
 digital('ai-search-visibility','AI Search Optimization (AEO & GEO)','Make business facts and useful answers easier for conventional search and AI-powered discovery tools to interpret.',['Question-led content and structured data review','Clear service descriptions and entity consistency','Readable, useful pages with relevant sources','Visibility checks and practical improvement recommendations'],marketing,'',true),
 digital('content-seo','Content & On-page SEO','Improve the information on your website for customers and search engines.',['Search intent and page topic research','Titles, headings and metadata improvements','Content refresh and internal linking','Content calendar and performance review'],marketing,'addon-seo,seo-growth,seo-authority'),
 digital('backlink-outreach','Off-page SEO & Link Outreach','Build a responsible plan for earning relevant mentions and links.',['Existing backlink review','Relevant directories and outreach research','Link-worthy content planning','Progress monitoring; no paid link schemes or ranking guarantees'],marketing,'seo-growth,seo-authority'),
 digital('website-health-audit','Website Health & Performance Audit','Identify issues that may reduce usability, search discovery or website reliability.',['Review mobile layouts and loading behavior','Check indexing, page errors and broken links','Review essential security and backup settings','Prioritized improvement report'],web),
 digital('competitor-digital-audit','Digital Competitor & Growth Analysis','Compare publicly visible digital channels to identify practical opportunities for your business.',['Competitor websites and public search presence','Content and enquiry-path comparisons','Local visibility and positioning review','Action plan based on findings'],marketing),
 digital('digital-business-card','Digital Business Card','Create a shareable mobile page with your company information, services and contact actions.',['Business branding and contact details','Clickable phone, email and social links','Shareable page link and optional QR code','Updates according to the agreed scope'],web),
 digital('website-recovery','Website Troubleshooting & Recovery','Investigate website outages, broken forms and other urgent online problems.',['Diagnose application, domain or hosting issue','Review available backups and recovery options','Repair and test agreed functionality','Document changes and prevention steps'],web)
];
export const extraDigitalPlans=[
 {id:'ecommerce-start',type:'plans',title:'E-commerce Website',category:'Service package',price:9999,period:'Per project',order:120,description:'A storefront designed for your products and customer journey.',included:'Product catalogue and category pages\nCart and checkout scope\nPayment and shipping integration options\nAdmin order and product management',support:'Hosting, payment provider charges and integration scope confirmed separately.',featured:false,published:true},
 {id:'seo-growth',type:'plans',title:'Growth SEO',category:'Service package',price:1999,period:'Per month',order:130,description:'Expand your search coverage with on-page and off-page improvements.',included:'Up to 25 tracked keyword targets by agreement\nContent refinement\nCompetitor research\nResponsible link development\nFortnightly progress review',support:'Target quantity and reporting scope confirmed in the quotation.',featured:false,published:true},
 {id:'seo-authority',type:'plans',title:'Authority SEO',category:'Service package',price:3499,period:'Per month',order:140,description:'A wider search programme for established websites with larger content needs.',included:'50+ keyword targets by agreement\nDetailed technical review\nContent planning and fixes\nRelevant outreach strategy\nWeekly reporting options',support:'No guaranteed rankings or traffic. Exact scope agreed in writing.',featured:false,published:true}
];
// Existing catalogue records are enriched without changing their original wording or publication setting.
export const existingDigitalFields={
 'website-development':{digitalFeatured:true,relatedPlans:'website-plans'},
 'ecommerce-website-development':{digitalFeatured:true,relatedPlans:'ecommerce-start'},
 'seo':{digitalFeatured:true,relatedPlans:'addon-seo,seo-growth,seo-authority'},
 'social-media-management':{digitalFeatured:true,relatedPlans:'addon-social'},
 'reels-editing':{digitalFeatured:true,relatedPlans:'addon-reels'},
 'digital-presence':{digitalFeatured:true,relatedPlans:'addon-presence'},
 'ota-listings':{digitalFeatured:true,relatedPlans:'addon-ota'},
 'website-support':{digitalFeatured:true,relatedPlans:'addon-support'},
 'technical-seo':{digitalFeatured:false,relatedPlans:'addon-seo,seo-growth,seo-authority'},
 'local-seo-gbp':{digitalFeatured:false,relatedPlans:'addon-seo,addon-gbp'}
};
export const extraDigitalCatalogue=[...extraDigitalServices,...extraDigitalPlans];
export const featuredOrder=['website-development','ecommerce-website-development','seo','google-business-management','ai-search-visibility','social-media-management','reels-editing','digital-presence','ota-listings','website-support'];
