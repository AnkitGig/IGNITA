const imageBaseUrl = process.env.REACT_APP_IMAGE_URL;
const imgcity1 = imageBaseUrl + "immersion/MiddleEastCollage.png";
const imgcity2 = imageBaseUrl + "immersion/CollagePosterSouth1.png";
const imgcity3 = imageBaseUrl + "immersion/Europe.png";
const imgcity4 = imageBaseUrl + "immersion/NorthAmericaCollagePoster.png";


const MiddleEastImmersionBanner = {
    title: "Middle East",
    content: <p>The <strong>Middle East</strong>, with key cities like <strong>Dubai and Sharjah</strong>, offers a unique landscape for <strong>global immersion
        </strong>. <strong>Dubai</strong>, a hub of <strong>innovation, business, and diversity</strong>, attracts professionals and entrepreneurs worldwide. <strong>Sharjah</strong>, the cultural capital, fosters <strong>art, literature, and academia</strong>, enriching cross-cultural experiences. Together, these cities create a dynamic environment for <strong>global business, cultural exchange, and international collaboration</strong>. With a blend of <strong>modern opportunities and rich traditions</strong>, the region is an ideal destination for those seeking <strong>international exposure, networking, and professional growth</strong> in a thriving <strong>global economy</strong>.</p>,
    image: imgcity1,  
};

const SouthEastAsiaImmersionBanner = {
    title: "South East Asia",
    content: <p><strong>Thailand and Malaysia</strong> offer a <strong>vibrant and diverse environment for global immersion</strong>, combining 
    <strong>economic growth, cultural richness, and business opportunities</strong>. <strong>Thailand</strong>, a key player in ASEAN, is 
    known for its <strong>booming tourism, manufacturing, and startup ecosystem</strong>, making it a hotspot for 
    <strong>international trade and investment</strong>. <strong>Malaysia</strong>, with its <strong>multicultural society and strong economic 
    infrastructure</strong>, serves as a bridge between <strong>Eastern and Western markets</strong>, offering exposure to <strong>finance, 
    technology, and sustainable development</strong>. Both countries provide a unique blend of <strong>modern innovation and traditional values</strong>, 
    making them ideal for <strong>cross-cultural learning, business expansion, and international networking</strong>.</p>,
    image: imgcity2,
};

const EuropeImmersionBanner = {
    title: "Europe",
    content: <p><strong>Europe</strong>, a hub of <strong>economic power, cultural diversity, and global innovation</strong>, offers unparalleled opportunities for <strong>international exposure and business expansion</strong>. Among its top destinations, <strong>France</strong> stands out for its leadership in <strong>luxury, fashion, finance, and technology</strong>, providing access to <strong>world-class education and global markets</strong>. Meanwhile, <strong>Germany</strong>, known for its <strong>engineering excellence, automotive industry, and strong economy</strong>, is a leader in <strong>manufacturing, sustainability, and industrial innovation</strong>. Both countries offer a unique blend of <strong>heritage and modern business ecosystems</strong>, making them ideal for <strong>cross-cultural learning, professional networking, and hands-on experience in international markets</strong>.</p>,
    image: imgcity3,
};

const NorthAmericaImmersionBanner = {
    title: "North America",
    content: "Engage with cutting-edge industries and leading institutions in North America. Gain valuable experience in a dynamic environment that fosters innovation and growth.",
    image: imgcity4,
};

export { 
  MiddleEastImmersionBanner, 
  SouthEastAsiaImmersionBanner, 
  EuropeImmersionBanner, 
  NorthAmericaImmersionBanner 
};
