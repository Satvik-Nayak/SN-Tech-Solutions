// Starting rates transcribed as factual reference values, with independently drafted scope.
export const websiteServices=[
 ['technical-seo','Technical SEO','Resolve technical barriers that affect how a website can be discovered and used.',['Crawlability and index coverage audit','Sitemap, redirects and canonical checks','Performance and mobile usability review','Prioritized technical improvements']],
 ['reels-editing','Short-form Video & Reels Editing','Turn approved business footage into polished social clips.',['Edit footage and trim for chosen channels','Captions, transitions and aspect-ratio preparation','Export ready for publishing','Agree on clip quantity and revision limits']],
 ['ota-listings','OTA & Travel Listing Management','Help accommodation and travel businesses maintain accurate listings on the booking platforms they use.',['Listing creation or content refresh','Photos, descriptions and amenity details','Rate and availability updates from approved data','Account access and listing audits']],
 ['digital-presence','Digital Presence Management','Coordinate website upkeep, search visibility, business profiles and social content under an agreed monthly scope.',['Website maintenance and content updates','Search visibility and local profile care','Social publishing schedule','Periodic performance review']],
 ['website-support','Website Maintenance & Technical Support','Keep an existing website healthy, secure and usable with planned technical care.',['Updates, backups and site checks','Fix agreed website issues','Monitor forms and essential links','Support schedule and escalation based on scope']]
].map(([id,title,description,included])=>({id,type:'services',title,category:id==='website-support'?'Custom Development & IT Solutions':'Marketing & Advertising',description,included:included.join('\n'),image:'/images/software.jpg',published:true}));
const plan=(id,title,price,order,description,included,support,featured=false)=>({id,type:'plans',title,category:'Website plan',price,period:'Per project',order,description,included:included.join('\n'),support,featured,published:true});
const addon=(id,title,price,order,description,period='Per month')=>({id,type:'plans',title,category:'Digital add-on',price,period,order,description,included:'',support:'',featured:false,published:true});
export const websitePlans=[
 plan('web-basic','Basic',1999,10,'A professional starting point for a new or small business.',['3 responsive pages','Mobile-friendly layouts','Essential search optimization','Enquiry form','Embedded location map','Links to social profiles'],'3 months of agreed support'),
 plan('web-standard','Standard',2999,20,'A richer online presence for growing businesses.',['5 custom-designed pages','Enhanced on-page SEO setup','WhatsApp enquiry integration','Analytics configuration','News or blog section','Photo gallery'],'6 months of agreed support'),
 plan('web-premium','Premium',6999,30,'A tailored website with stronger lead generation and visibility.',['Up to 10 pages','Premium custom interface','Comprehensive SEO setup','Lead capture and live chat','Performance and security checks','Google Business Profile setup'],'12 months of agreed support',true),
 plan('web-ultra','Ultra Premium',9999,40,'A custom digital platform for more complex requirements.',['Extended page scope (unlimited option by agreement)','Luxury custom visual design','E-commerce-ready structure','Booking or appointment tools','Custom motion and interactions','SEO strategy and reporting options','Social channel integration'],'Priority and long-term support terms agreed in the quotation'),
 addon('addon-seo','SEO & Local Search',999,50,'Search audits, local visibility improvements and ongoing optimization.'),
 addon('addon-gbp','Google Business Profile',499,60,'Profile information, photos and local listing upkeep.'),
 addon('addon-social','Social Media Management',999,70,'Social content planning and agreed publishing support.'),
 addon('addon-reels','Reels & Short Video',999,80,'Editing social clips using your approved footage.'),
 addon('addon-presence','Digital Presence Plan',2500,90,'An agreed bundle of website care, search, social and profile management.'),
 addon('addon-support','Website Technical Support',1299,100,'Scheduled updates and agreed website maintenance.'),
 addon('addon-ota','OTA & Listing Support',299,110,'Help with accommodation and travel platform listing content.','Per listing')
];
export const websiteCatalogueUpdates=[...websiteServices,...websitePlans];
