const imageBaseUrl = process.env.REACT_APP_IMAGE_URL;

const stbg = imageBaseUrl + "homestudybg.svg";
const imbg = imageBaseUrl + "homeimmigrationbg.svg";
const mbbg = imageBaseUrl + "homembbsbg.svg";
const tpbg = imageBaseUrl + "hometestprepbg.svg";
const st = imageBaseUrl + "homestudyabroad.svg";
const im = imageBaseUrl + "homeBanner/immersion.jpg";
const mb = imageBaseUrl + "homeBanner/IR.jpg";
const tp = imageBaseUrl + "hometest.svg";

const ourserviceshomedata = [
    {
        background: stbg,
        image: st,
        title: "STUDY ABROAD",
        path: "/study-abroad"
    },
    {
        background: imbg,
        image: im,
        title: "IMMERSION",
        path: "/immersion"
    },
    {
        background: mbbg,
        image: mb,
        title: "INTERNATIONAL ENGAGEMENT",
        path: "/international-relation"
    },
    {
        background: tpbg,
        image: tp,
        title: "TEST PREP",
        path: "/test"
    },
];
export default ourserviceshomedata;
