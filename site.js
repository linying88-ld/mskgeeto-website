const translations = {
  en: {
    navHome:"Home",navProducts:"Products",navAbout:"About Us",navContact:"Contact",navInquiry:"Get a Quote",
    heroEyebrow:"AUTOMOTIVE LIGHTING MANUFACTURER",heroTitle:'Lighting the road.<br><em>Driving innovation.</em>',
    heroLead:"Your trusted manufacturing partner for automotive LED, HID xenon and lighting upgrade solutions.",
    exploreProducts:"Explore Products",contactSales:"Contact Sales",heroNote:"OEM / ODM · Wholesale · Global Supply",
    stripLed:"Headlight Solutions",stripHid:"Xenon Technology",stripOem:"Flexible Manufacturing",stripGlobal:"Worldwide Cooperation",
    productsEyebrow:"OUR PRODUCT RANGE",productsTitle:'Lighting solutions<br><em>for every upgrade.</em>',
    productsIntro:"Explore our automotive lighting range. Contact us for specifications, wholesale enquiries and customized solutions.",
    filterAll:"All Products",loading:"Loading products…",catalogNote:"Looking for a specific model? Send us your requirements and our team will assist you.",
    aboutEyebrow:"ABOUT MSK&GEETO",aboutTitle:'A lighting partner<br>built around <em>your business.</em>',
    aboutText:"MSK&Geeto Auto Lighting focuses on automotive lighting products and upgrade solutions, including LED headlights, HID xenon bulbs, projector lenses, angel eyes and ambient lighting.",
    aboutText2:"We welcome distributors, importers, wholesalers and automotive upgrade businesses worldwide. Talk to us about product selection, customization and cooperation.",
    talkToUs:"Talk to our team",contactEyebrow:"LET'S WORK TOGETHER",contactTitle:'Have a project<br>in <em>mind?</em>',
    contactText:"Tell us what products you are looking for. Our sales team will be happy to discuss your requirements.",
    chatWhatsApp:"Chat with our sales team",sendEmail:"Send us an enquiry",viewDetails:"View details ↗",noProducts:"No products in this category yet."
  },
  zh: {
    navHome:"首页",navProducts:"产品中心",navAbout:"关于我们",navContact:"联系我们",navInquiry:"获取报价",
    heroEyebrow:"汽车照明产品制造商",heroTitle:'点亮前行之路。<br><em>驱动照明创新。</em>',
    heroLead:"专注汽车 LED、HID 氙气灯及汽车照明升级解决方案，为全球客户提供可靠的产品与合作支持。",
    exploreProducts:"浏览产品",contactSales:"联系销售",heroNote:"OEM / ODM · 批发供应 · 服务全球",
    stripLed:"LED 车灯方案",stripHid:"氙气照明技术",stripOem:"灵活定制生产",stripGlobal:"全球合作伙伴",
    productsEyebrow:"产品系列",productsTitle:'多元照明方案<br><em>满足升级需求。</em>',
    productsIntro:"浏览我们的汽车照明产品系列。如需产品规格、批发报价或定制方案，欢迎联系我们。",
    filterAll:"全部产品",loading:"正在加载产品…",catalogNote:"正在寻找特定型号？请发送您的需求，我们将为您提供协助。",
    aboutEyebrow:"关于 MSK&GEETO",aboutTitle:'值得信赖的照明伙伴，<br><em>助力您的业务。</em>',
    aboutText:"MSK&Geeto Auto Lighting 专注汽车照明产品及升级解决方案，产品包括 LED 车灯、HID 氙气灯、汽车透镜、天使眼和汽车氛围灯。",
    aboutText2:"我们欢迎全球经销商、进口商、批发商及汽车改装行业客户洽谈合作。欢迎咨询产品选型、定制及合作事宜。",
    talkToUs:"联系销售团队",contactEyebrow:"期待与您合作",contactTitle:'有产品需求？<br><em>欢迎联系我们。</em>',
    contactText:"告诉我们您正在寻找的产品，我们的销售团队将很乐意与您沟通需求。",
    chatWhatsApp:"通过 WhatsApp 联系销售",sendEmail:"发送产品询盘",viewDetails:"查看详情 ↗",noProducts:"该分类暂时没有产品。"
  }
};
let currentLang="en", allProducts=[];
const cfg=window.SITE_CONFIG||{};
function t(key){return (translations[currentLang]||translations.en)[key]||key;}
function setLanguage(lang){
  currentLang=lang;
  document.documentElement.lang=lang==="zh"?"zh-CN":"en";
  document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(translations[lang][k])el.innerHTML=translations[lang][k];});
  document.getElementById("langSwitch").textContent=lang==="en"?"中文":"EN";
  renderProducts(document.querySelector(".filter.active")?.dataset.filter||"all");
}
document.getElementById("langSwitch").addEventListener("click",()=>setLanguage(currentLang==="en"?"zh":"en"));
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");renderProducts(btn.dataset.filter);
}));
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function productCard(p){
 const title=currentLang==="zh"?(p.name_zh||p.name_en||p.name||"Product"):(p.name_en||p.name||"Product");
 const desc=currentLang==="zh"?(p.description_zh||p.description_en||""):(p.description_en||"");
 const image=p.image||"";
 const img=image?`<img src="${esc(image)}" alt="${esc(title)}" loading="lazy" onerror="this.remove()">`:`<div class="image-placeholder">MSK&GEETO</div>`;
 const category=esc(p.category||"Automotive Lighting");
 const link=`https://wa.me/${cfg.whatsapp||"8618566201434"}?text=${encodeURIComponent((currentLang==="zh"?"您好，我想咨询产品：":"Hello, I am interested in: ")+title+(p.model?" ("+p.model+")":""))}`;
 return `<article class="product-card"><div class="product-image">${img}</div><div class="product-info"><span class="product-category">${category}</span><h3>${esc(title)}</h3><p>${esc(desc)}</p><a class="product-link" href="${link}" target="_blank" rel="noopener">${t("viewDetails")}</a></div></article>`;
}
function renderProducts(filter="all"){
 const grid=document.getElementById("productGrid");
 let list=allProducts.filter(p=>p.published!==false);
 if(filter!=="all")list=list.filter(p=>p.category===filter);
 grid.innerHTML=list.length?list.map(productCard).join():`<div class="empty-state">${t("noProducts")}</div>`;
}
async function loadProducts(){
 const grid=document.getElementById("productGrid");
 if(!cfg.githubOwner||cfg.githubOwner==="YOUR_GITHUB_USERNAME"||!cfg.githubRepo){grid.innerHTML='<div class="empty-state">Please complete GitHub setup in <code>assets/config.js</code>. / 请先完成 GitHub 配置。</div>';return;}
 try{
  const url=`https://api.github.com/repos/${encodeURIComponent(cfg.githubOwner)}/${encodeURIComponent(cfg.githubRepo)}/contents/content/products?ref=${encodeURIComponent(cfg.branch||"main")}`;
  const res=await fetch(url,{headers:{"Accept":"application/vnd.github+json"}});
  if(!res.ok)throw new Error("GitHub repository not ready");
  const files=await res.json();
  const jsonFiles=files.filter(f=>f.type==="file"&&f.name.endsWith(".json"));
  allProducts=await Promise.all(jsonFiles.map(async f=>{const r=await fetch(f.download_url);return r.ok?r.json():null;}));
  allProducts=allProducts.filter(Boolean).sort((a,b)=>(a.sort_order||999)-(b.sort_order||999));
  renderProducts();
 }catch(e){grid.innerHTML='<div class="empty-state">Product catalogue is being prepared. Please contact us for our latest catalogue.<br>产品目录正在准备中，欢迎联系我们获取最新目录。</div>';}
}
loadProducts();
